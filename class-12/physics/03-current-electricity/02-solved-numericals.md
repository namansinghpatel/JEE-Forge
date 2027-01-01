# Current Electricity — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** wires without a given resistance have none. $\varepsilon$ or $E$ is the emf, $r$ the inner resistance of a cell. $e=1.6\times10^{-19}$ C, $\rho_{Cu}=1.7\times10^{-8}$ Ω m. Meters are ideal unless stated.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Counting electrons · [B2](#b2) Slow electrons · [B3](#b3) Copper wire · [B4](#b4) Stretched · [B5](#b5) Mixed circuit · [B6](#b6) Light bulb · [B7](#b7) Electricity bill · [B8](#b8) Real cell · [B9](#b9) Warm wire · [B10](#b10) At a branch point · [B11](#b11) Bridge · [B12](#b12) Metre bridge · [B13](#b13) Series or parallel? · [B14](#b14) Voltage divider · [B15](#b15) Current density

**🟡 Medium** — [M1](#m1) Ten per cent longer · [M2](#m2) Two bulbs · [M3](#m3) Two measurements · [M4](#m4) Who feeds whom? · [M5](#m5) Endless ladder · [M6](#m6) Best grouping · [M7](#m7) Greatest power · [M8](#m8) New meters from an old one · [M9](#m9) Shifted balance · [M10](#m10) Kettle with two coils · [M11](#m11) More at the edge · [M12](#m12) Independent of temperature · [M13](#m13) Capacitor at rest · [M14](#m14) The meter disturbs · [M15](#m15) Three branches

**🔴 Advanced** — [A1](#a1) Filling up · [A2](#a2) Bridge out of balance · [A3](#a3) Cone · [A4](#a4) From inside to outside · [A5](#a5) Wire circle · [A6](#a6) Matching: cube · [A7](#a7) Fuse wire · [A8](#a8) After the switch · [A9](#a9) RC with two resistors · [A10](#a10) Not Ohm · [A11](#a11) Small voltages · [A12](#a12) Replacement source · [A13](#a13) Thick and thin · [A14](#a14) Temperature of a wire · [A15](#a15) Cables of the space station

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Counting electrons

![B1 Counting electrons](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

A current of $2$ A flows in a wire. How many electrons pass a cross-section per second?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- "per second" → $q=It$, then ÷ $e$

**2. Which idea, and why?** Current is charge per time.

📖 **Not clear yet? Read:** [Lesson 1: What flows in a wire?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $n=\dfrac{It}e=\dfrac2{1.6\times10^{-19}}$.

**✅ Answer.** $1.25\times10^{19}$

**🔍 Does it make sense?** $1.25\times10^{19}\cdot1.6\times10^{-19}=2$. ✓

</details>

---

<a id="b2"></a>
### B2 · Slow electrons

![B2 Slow electrons](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

$1.36$ A flow in a copper wire of $1$ mm². Copper has $8.5\times10^{28}$ free electrons per m³. Find the drift speed.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- free electrons per m³, area → $I=neAv_d$

**2. Which idea, and why?** All electrons in a short piece of wire march on together.

📖 **Not clear yet? Read:** [Lesson 2: The slow march of the electrons](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $v_d=\dfrac I{neA}=\dfrac{1.36}{8.5\times10^{28}\cdot1.6\times10^{-19}\cdot10^{-6}}$.

**✅ Answer.** $10^{-4}$ m/s $=0.1$ mm/s

**🔍 Does it make sense?** $8.5\cdot1.6\times10^{28-19-6}=13600$: $\dfrac{1.36}{13600}=10^{-4}$. ✓

</details>

---

<a id="b3"></a>
### B3 · Copper wire

![B3 Copper wire](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Find the resistance of $100$ m of copper wire with $1$ mm².

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- length and area → $\dfrac{\rho L}A$

**2. Which idea, and why?** Long: more. Thick: less.

📖 **Not clear yet? Read:** [Lesson 3: Why wires resist](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $R=\dfrac{\rho L}A=\dfrac{1.7\times10^{-8}\cdot100}{10^{-6}}$.

**✅ Answer.** $1.7$ Ω

**🔍 Does it make sense?** $1.7\times10^{-8}\cdot10^8=1.7$. ✓

**🩺 Where students slip.** mm² not changed into m².

</details>

---

<a id="b4"></a>
### B4 · Stretched

![B4 Stretched](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

A wire of $R$ is pulled to double length. Find the new resistance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "pulled to double length" → volume stays

**2. Which idea, and why?** Longer **and** thinner.

📖 **Not clear yet? Read:** [Lesson 3: Why wires resist](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** The volume stays: length $2L$, area $\dfrac A2$.

**✅ Answer.** $4R$

**🔍 Does it make sense?** $2\cdot2=4$. ✓

**🩺 Where students slip.** $2R$.

</details>

---

<a id="b5"></a>
### B5 · Mixed circuit

![B5 Mixed circuit](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

$2$ Ω in series with a pair ($6$ Ω parallel to $3$ Ω) at $12$ V. Find the total resistance and the current.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- a pair side by side → first this pair

**2. Which idea, and why?** Simplify from the inside out.

📖 **Not clear yet? Read:** [Lesson 5: One after the other, side by side](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** Pair: $\dfrac{6\cdot3}9=2$ Ω.

**Step 2.** $R=4$ Ω, $I=\dfrac{12}4$.

**✅ Answer.** $4$ Ω; $3$ A

**🔍 Does it make sense?** $3$ A: $6$ V on $2$ Ω, $6$ V on the pair. ✓

</details>

---

<a id="b6"></a>
### B6 · Light bulb

![B6 Light bulb](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

A bulb is marked $100$ W, $220$ V. Find its resistance and current in operation.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- "$100$ W, $220$ V" → $P=\dfrac{V^2}R$

**2. Which idea, and why?** Both numbers belong together.

📖 **Not clear yet? Read:** [Lesson 6: Heat and light](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $R=\dfrac{V^2}P$, $I=\dfrac PV$.

**✅ Answer.** $484$ Ω; $0.45$ A

**🔍 Does it make sense?** $484\cdot0.4545=220$. ✓

</details>

---

<a id="b7"></a>
### B7 · Electricity bill

![B7 Electricity bill](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

A heater of $2$ kW runs $3$ hours a day for $30$ days. One kWh costs $8$ rupees. Find the price.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- kW and hours → energy in kWh

**2. Which idea, and why?** One pays for energy.

📖 **Not clear yet? Read:** [Lesson 6: Heat and light](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $2\cdot3\cdot30=180$ kWh.

**✅ Answer.** $1440$ rupees

**🔍 Does it make sense?** $180\cdot8=1440$. ✓

</details>

---

<a id="b8"></a>
### B8 · Real cell

![B8 Real cell](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

A cell ($1.5$ V, $0.5$ Ω) feeds $2.5$ Ω. Find the current and the voltage at the poles.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "real cell" → $r$ in series

**2. Which idea, and why?** A part of the voltage stays inside.

📖 **Not clear yet? Read:** [Lesson 7: The real cell](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $I=\dfrac\varepsilon{R+r}=\dfrac{1.5}3$.

**Step 2.** $V=\varepsilon-Ir$.

**✅ Answer.** $0.5$ A; $1.25$ V

**🔍 Does it make sense?** $0.5\cdot2.5=1.25$. ✓

</details>

---

<a id="b9"></a>
### B9 · Warm wire

![B9 Warm wire](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

A coil has $50$ Ω at $20$ °C and $60$ Ω after some time. Find its temperature. ($\alpha=4\times10^{-3}$ per K at $20$ °C)

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- two resistances, $\alpha$ → temperature

**2. Which idea, and why?** $R=R_0(1+\alpha\thinspace \Delta T)$.

📖 **Not clear yet? Read:** [Lesson 4: Hot wires and bent graphs](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $60=50(1+\alpha\Delta T)$, $\Delta T=\dfrac{0.2}{0.004}$.

**✅ Answer.** $70$ °C

**🔍 Does it make sense?** $50\cdot1.2=60$; $20+50=70$. ✓

**🩺 Where students slip.** Answering $50$ °C.

</details>

---

<a id="b10"></a>
### B10 · At a branch point

![B10 At a branch point](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

$5$ A flow into a point, $2$ A and $4$ A flow out through two wires. What about the fourth wire?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "flow into a point" → in = out

**2. Which idea, and why?** No charge piles up.

📖 **Not clear yet? Read:** [Lesson 9: Kirchhoff: walk around once](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** In = out: $5+x=6$.

**✅ Answer.** $1$ A flows **in**

**🔍 Does it make sense?** $5+1=2+4$. ✓

</details>

---

<a id="b11"></a>
### B11 · Bridge

![B11 Bridge](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

In a balanced bridge $P=10$, $Q=20$, $R=15$ Ω. Find $S$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- "balanced" → equal ratios

**2. Which idea, and why?** No current in the middle.

📖 **Not clear yet? Read:** [Lesson 10: The bridge: looking for zero](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $\dfrac PQ=\dfrac RS$.

**✅ Answer.** $30$ Ω

**🔍 Does it make sense?** $\dfrac{10}{20}=\dfrac{15}{30}$. ✓

</details>

---

<a id="b12"></a>
### B12 · Metre bridge

![B12 Metre bridge](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

With $6$ Ω in the left gap the balance is at $40$ cm. Find the resistance in the right gap.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "balance at $40$ cm" → $40:60$

**2. Which idea, and why?** The wire pieces are the other two resistors.

📖 **Not clear yet? Read:** [Lesson 10: The bridge: looking for zero](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $\dfrac6S=\dfrac{40}{60}$.

**✅ Answer.** $9$ Ω

**🔍 Does it make sense?** $\dfrac69=\dfrac{40}{60}$. ✓

**🩺 Where students slip.** $4$ Ω: ratio turned.

</details>

---

<a id="b13"></a>
### B13 · Series or parallel?

![B13 Series or parallel?](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Two cells ($2$ V, $1$ Ω each) feed $1$ Ω. Find the current for cells in series and in parallel.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- two equal cells → series or parallel

**2. Which idea, and why?** Series: emf and $r$ double. Parallel: only $r$ halves.

📖 **Not clear yet? Read:** [Lesson 8: Cells in a team](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** Series: $\dfrac4{1+2}$. Parallel: $\dfrac2{1+0.5}$.

**✅ Answer.** $1.33$ A in both cases (because $R=r$)

**🔍 Does it make sense?** $\dfrac43=\dfrac2{1.5}$. ✓

</details>

---

<a id="b14"></a>
### B14 · Voltage divider

![B14 Voltage divider](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

$4$ kΩ and $2$ kΩ in series at $12$ V. Find the voltage of the $2$ kΩ.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- two in series → voltage shared like the resistances

**2. Which idea, and why?** Same current in both.

📖 **Not clear yet? Read:** [Lesson 5: One after the other, side by side](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $12\cdot\dfrac26$.

**✅ Answer.** $4$ V

**🔍 Does it make sense?** $8+4=12$. ✓

</details>

---

<a id="b15"></a>
### B15 · Current density

![B15 Current density](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

$5$ A flow in a copper wire of $2$ mm². Find $J$ and the field in the wire.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- $J$, field in the wire → $J=\dfrac IA$, $E=\rho J$

**2. Which idea, and why?** Ohm's law for one point.

📖 **Not clear yet? Read:** [Lesson 1: What flows in a wire?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $J=\dfrac IA=\dfrac5{2\times10^{-6}}$.

**Step 2.** $E=\rho J$.

**✅ Answer.** $2.5\times10^6$ A/m²; $0.043$ V/m

**🔍 Does it make sense?** $1.7\times10^{-8}\cdot2.5\times10^6=0.0425$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Ten per cent longer

![M1 Ten per cent longer](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

A wire is stretched by $10\thinspace \%$. By how much does its resistance grow?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- "stretched by $10\%$" → factor $1.1$

**2. Which idea, and why?** $R=\dfrac{\rho L}A$ with $A\propto\dfrac1L$.

**3. My strategy.** Square the factor.

📖 **Not clear yet? Read:** [Lesson 3: Why wires resist](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** $R\propto L^2$ at constant volume.

**Step 1.** The volume stays: length $\times1.1$, area $\times\dfrac1{1.1}$.

**Step 2.** $R=\dfrac{\rho L}A$: factor $1.1\cdot1.1=1.21$.

**Step 3.** The resistance grows by $21\%$.

**✅ Answer.** $21\thinspace \%$

**🔍 Does it make sense?** $0.21$, a little more than $2\cdot0.10$. ✓

**🩺 Where students slip.** Taking $10\thinspace \%$, or $20\thinspace \%$ from the rule for small changes.

</details>

---

<a id="m2"></a>
### M2 · Two bulbs

![M2 Two bulbs](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Bulbs of $60$ W and $100$ W (both $220$ V) are joined in series to $220$ V. Which one is brighter? Find the total power.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- "in series" → same current

**2. Which idea, and why?** $P=I^2R$: the larger $R$ wins.

**3. My strategy.** Compare the resistances, then total power.

📖 **Not clear yet? Read:** [Lesson 6: Heat and light](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** Same current: power $\propto R$. $R=\dfrac{V^2}P$.

**Step 1.** The $60$ W bulb has the larger resistance.

**Step 2.** $P=\dfrac{60\cdot100}{160}$.

**✅ Answer.** The $60$ W bulb; $37.5$ W

**🔍 Does it make sense?** $\dfrac{6000}{160}=37.5$. ✓

**🩺 Where students slip.** Believing the printed power. It holds only at $220$ V.

</details>

---

<a id="m3"></a>
### M3 · Two measurements

![M3 Two measurements](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

A cell gives $0.5$ A through $2$ Ω and $0.25$ A through $5$ Ω. Find emf and inner resistance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- two loads → two equations

**2. Which idea, and why?** $\varepsilon$ and $r$ are the same in both.

**3. My strategy.** Set equal, $r$, then $\varepsilon$.

📖 **Not clear yet? Read:** [Lesson 7: The real cell](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** $\varepsilon=I(R+r)$ twice.

**Step 1.** The emf is the same in both cases: $\varepsilon=I(R+r)$.

**Step 2.** $0.5(2+r)=0.25(5+r)$.

**Step 3.** $1+0.5r=1.25+0.25r$: $r=1$ Ω.

**Step 4.** $\varepsilon=0.5\cdot3=1.5$ V.

**✅ Answer.** $1.5$ V; $1$ Ω

**🔍 Does it make sense?** $0.5\cdot3=0.25\cdot6=1.5$. ✓

**🩺 Where students slip.** Forgetting $r$ in one of the equations.

</details>

---

<a id="m4"></a>
### M4 · Who feeds whom?

![M4 Who feeds whom?](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

A cell of $12$ V ($2$ Ω) and a cell of $6$ V ($3$ Ω) are parallel (plus to plus) and feed $6$ Ω. Find the voltage and all currents.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- two cells parallel → one unknown potential

**2. Which idea, and why?** What flows into a point also flows out.

**3. My strategy.** Name the point $x$, write the currents, signs tell the direction.

📖 **Not clear yet? Read:** [Lesson 9: Kirchhoff: walk around once](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Potential method: minus side $0$, plus side $x$.

**Step 1.** Minus side $0$, plus side $x$. Currents into the point = current through $6$ Ω: $\dfrac{12-x}2+\dfrac{6-x}3=\dfrac x6$.

**Step 2.** Times $6$: $36-3x+12-2x=x$: $x=8$ V.

**Step 3.** First cell: $\dfrac{12-8}2=2$ A. $6$ Ω: $\dfrac86=\dfrac43$ A.

**Step 4.** Second cell: $\dfrac{6-8}3=-\dfrac23$ A: the current goes into it.

**✅ Answer.** $8$ V; $2$ A from the first cell, $\dfrac43$ A in $6$ Ω; the second cell is **charged** with $\dfrac23$ A

**🔍 Does it make sense?** $2=\dfrac43+\dfrac23$. ✓

**🩺 Where students slip.** Assuming that both cells give current.

</details>

---

<a id="m5"></a>
### M5 · Endless ladder

![M5 Endless ladder](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

An endless ladder has $1$ Ω in series and $2$ Ω across in every step. Find its resistance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- "endless" → one step less is the same

**2. Which idea, and why?** $R$ stands again behind the first step.

**3. My strategy.** Equation for $R$, positive solution.

📖 **Not clear yet? Read:** [Lesson 12: Networks that look terrible](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** Cut off the first step: the rest is the same $R$.

**Step 1.** Behind the first step stands the same ladder $R$.

**Step 2.** $R=1+\dfrac{2R}{2+R}$.

**Step 3.** $R(2+R)=2+R+2R$: $R^2-R-2=0$.

**Step 4.** $R=2$ Ω ($-1$ makes no sense).

**✅ Answer.** $2$ Ω

**🔍 Does it make sense?** $1+\dfrac{4}{4}=2$. ✓

**🩺 Where students slip.** Adding a few steps and guessing the limit.

</details>

---

<a id="m6"></a>
### M6 · Best grouping

![M6 Best grouping](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

$12$ cells ($1.5$ V, $0.5$ Ω) shall give the greatest current through $1.5$ Ω. How must they be grouped? Find the current.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "greatest current", $12$ cells → inner = outer

**2. Which idea, and why?** The product $nm$ is fixed.

**3. My strategy.** $n$ in a row, $m$ rows: ratio and product.

📖 **Not clear yet? Read:** [Lesson 8: Cells in a team](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** Inner resistance of the group = outer resistance: $\dfrac{nr}m=R$, $nm=12$.

**Step 1.** $n$ cells in a row, $m$ rows: inner resistance $\dfrac{0.5n}m$. Greatest current: equal to $1.5$: $\dfrac nm=3$.

**Step 2.** $nm=12$: $n=6$, $m=2$.

**Step 3.** $I=\dfrac{6\cdot1.5}{1.5+1.5}=3$ A.

**✅ Answer.** $2$ rows of $6$; $3$ A

**🔍 Does it make sense?** $6$ in series: $3$ Ω, two rows: $1.5$ Ω. ✓

**🩺 Where students slip.** Putting all in series without checking.

</details>

---

<a id="m7"></a>
### M7 · Greatest power

![M7 Greatest power](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

A battery has $12$ V and $2$ Ω. For which outer resistance is the outer power greatest? Find this power and the useful part.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "greatest outer power" → $R=r$

**2. Which idea, and why?** Large $R$: little current. Small $R$: little voltage.

**3. My strategy.** Current, power, compare with the total.

📖 **Not clear yet? Read:** [Lesson 7: The real cell](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** $R=r$.

**Step 1.** The outer power is greatest at $R=r=2$ Ω.

**Step 2.** $I=\dfrac{12}{2+2}=3$ A.

**Step 3.** $P=I^2R=18$ W.

**Step 4.** The battery gives $\varepsilon I=36$ W: half is useful.

**✅ Answer.** $2$ Ω; $18$ W; $50\thinspace \%$

**🔍 Does it make sense?** $9\cdot2=18=\dfrac{36}2$. ✓

**🩺 Where students slip.** Choosing $R=0$ because the current is greatest then.

</details>

---

<a id="m8"></a>
### M8 · New meters from an old one

![M8 New meters from an old one](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

A galvanometer has $99$ Ω and full scale at $1$ mA. Make (a) an ammeter up to $100$ mA (b) a voltmeter up to $10$ V.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- same instrument, two jobs → shunt or series resistor

**2. Which idea, and why?** The coil must never get more than $1$ mA.

**3. My strategy.** (a) same voltage in both paths. (b) total resistance minus $G$.

📖 **Not clear yet? Read:** [Lesson 11: Meters that do not disturb](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** (a) lead the rest past it (b) limit the current.

**Step 1.** (a) $S=\dfrac{1\cdot99}{100-1}$.

**Step 2.** (b) $R=\dfrac{10}{0.001}-99$.

**✅ Answer.** (a) $1$ Ω parallel (b) $9901$ Ω in series

**🔍 Does it make sense?** (a) $99$ mA $\cdot1$ Ω $=1$ mA $\cdot99$ Ω. ✓

**🩺 Where students slip.** Forgetting to subtract $G$ in (b).

</details>

---

<a id="m9"></a>
### M9 · Shifted balance

![M9 Shifted balance](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

In a metre bridge $2$ Ω (left) and $3$ Ω (right) are balanced. Then $6$ Ω is joined parallel to the $3$ Ω. By how much does the balance point move?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- metre bridge, one side changed → new ratio

**2. Which idea, and why?** Lengths are in the ratio of the resistances.

**3. My strategy.** Both balance points, subtract.

📖 **Not clear yet? Read:** [Lesson 10: The bridge: looking for zero](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Calculate both lengths.

**Step 1.** First: $\dfrac l{100-l}=\dfrac23$: $40$ cm.

**Step 2.** $3\parallel6=2$ Ω: $50$ cm.

**✅ Answer.** $10$ cm to the right

**🔍 Does it make sense?** $2:2$: the middle. ✓

**🩺 Where students slip.** Moving it in the wrong direction. A smaller right side needs a shorter right wire.

</details>

---

<a id="m10"></a>
### M10 · Kettle with two coils

![M10 Kettle with two coils](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

One coil boils the water in $6$ minutes, the other one in $12$ minutes. How long do both need (a) in parallel (b) in series?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- same water → same heat

**2. Which idea, and why?** $\dfrac{V^2}Rt$ is fixed: $t\propto R$.

**3. My strategy.** Times behave like the resistances.

📖 **Not clear yet? Read:** [Lesson 6: Heat and light](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** Same heat, same voltage: $t\propto R$.

**Step 1.** Same heat: $Q=\dfrac{V^2}Rt$, so $t\propto R$: the coils behave like $6$ and $12$ "units of resistance".

**Step 2.** (a) Parallel: $\dfrac1t=\dfrac16+\dfrac1{12}=\dfrac14$: $4$ min.

**Step 3.** (b) Series: $6+12=18$ min.

**✅ Answer.** (a) $4$ min (b) $18$ min

**🔍 Does it make sense?** $\dfrac{6\cdot12}{18}=4$. ✓

**🩺 Where students slip.** Thinking that series is faster because two coils heat.

</details>

---

<a id="m11"></a>
### M11 · More at the edge

![M11 More at the edge](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

In a wire of radius $R$ the current density grows from the middle to the edge: $J=J_0\dfrac rR$. Find the current.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- $J$ depends on $r$ → rings

**2. Which idea, and why?** On one ring $J$ is constant.

**3. My strategy.** Current of a ring, integrate.

📖 **Not clear yet? Read:** [Lesson 1: What flows in a wire?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Cut into rings of area $2\pi r\thinspace dr$.

**Step 1.** $I=\displaystyle\int_0^RJ_0\frac rR2\pi r\thinspace dr$.

**✅ Answer.** $\dfrac23\pi R^2J_0$

**🔍 Does it make sense?** Between $\dfrac12$ and $1$ times $\pi R^2J_0$. ✓

**🩺 Where students slip.** Taking the mean value $\dfrac{J_0}2$ times the area. The outer rings are larger.

</details>

---

<a id="m12"></a>
### M12 · Independent of temperature

![M12 Independent of temperature](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

A standard resistor of $110$ Ω shall not depend on temperature. It is made of carbon ($\alpha=-0.0005$) and iron ($\alpha=+0.005$) in series. Find both resistances.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "not depend on temperature" → changes cancel

**2. Which idea, and why?** One $\alpha$ is negative.

**3. My strategy.** $R_1\alpha_1+R_2\alpha_2=0$ and the sum.

📖 **Not clear yet? Read:** [Lesson 4: Hot wires and bent graphs](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** The changes must cancel: $R_1\alpha_1+R_2\alpha_2=0$.

**Step 1.** The changes must cancel: $R_C\cdot0.0005=R_{Fe}\cdot0.005$.

**Step 2.** $R_C=10R_{Fe}$.

**Step 3.** Together $11R_{Fe}=110$: $R_{Fe}=10$ Ω, $R_C=100$ Ω.

**✅ Answer.** Carbon $100$ Ω, iron $10$ Ω

**🔍 Does it make sense?** $100\cdot0.0005=10\cdot0.005$. ✓

**🩺 Where students slip.** Making the resistances equal.

</details>

---

<a id="m13"></a>
### M13 · Capacitor at rest

![M13 Capacitor at rest](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

$2$ Ω and $4$ Ω are in series at $12$ V. A capacitor of $3$ μF lies parallel to the $4$ Ω. Find its charge after a long time.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "after a long time" → capacitor = cut

**2. Which idea, and why?** Full capacitors carry no current.

**3. My strategy.** Current without it, voltage at its place, charge.

📖 **Not clear yet? Read:** [Lesson 13: A capacitor joins the circuit](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** No current through the capacitor. It only shows the voltage of the $4$ Ω.

**Step 1.** After a long time no current flows into the capacitor: leave it out.

**Step 2.** $I=\dfrac{12}{2+4}=2$ A, voltage of the $4$ Ω: $8$ V.

**Step 3.** $Q=CV=3\cdot8=24\ \mu\mathrm C$.

**✅ Answer.** $24$ μC

**🔍 Does it make sense?** $3\cdot8=24$. ✓

**🩺 Where students slip.** Taking $12$ V for the capacitor.

</details>

---

<a id="m14"></a>
### M14 · The meter disturbs

![M14 The meter disturbs](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Two resistors of $100$ Ω are in series at $12$ V. A voltmeter with $100$ Ω measures one of them. What does it show?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- voltmeter with a given resistance → part of the circuit

**2. Which idea, and why?** It opens a second path.

**3. My strategy.** New pair, then voltage divider.

📖 **Not clear yet? Read:** [Lesson 11: Meters that do not disturb](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** The voltmeter is a resistor, too.

**Step 1.** $100\parallel100=50$ Ω.

**Step 2.** $12\cdot\dfrac{50}{150}$.

**✅ Answer.** $4$ V instead of $6$ V

**🔍 Does it make sense?** $4+8=12$. ✓

**🩺 Where students slip.** Treating every voltmeter as ideal.

</details>

---

<a id="m15"></a>
### M15 · Three branches

![M15 Three branches](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

A point P is joined by $2$ Ω to $10$ V, by $4$ Ω to $4$ V and by $4$ Ω to $0$ V. Find its potential.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- three branches at P → one equation

**2. Which idea, and why?** The sum of all currents at P is zero.

**3. My strategy.** Times $4$, solve for $x$.

📖 **Not clear yet? Read:** [Lesson 9: Kirchhoff: walk around once](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** Sum of the currents out of P is zero.

**Step 1.** All currents that leave P add to zero: $\dfrac{x-10}2+\dfrac{x-4}4+\dfrac{x-0}4=0$.

**Step 2.** Times $4$: $2x-20+x-4+x=0$.

**Step 3.** $4x=24$: $x=6$ V.

**✅ Answer.** $6$ V

**🔍 Does it make sense?** $-2+0.5+1.5=0$. ✓

**🩺 Where students slip.** Taking the mean value of the three potentials.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Filling up

![A1 Filling up](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A capacitor of $2$ μF is charged by $12$ V through $1$ MΩ. After which time has it $6$ V? How large is the current then? How much heat arises in all?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Charge trickles through a large resistor into a capacitor, slower and slower.

**2. What do the words tell me?**

- "after which time" → $e^{-t/RC}$

**3. What do I want, and what is my plan?**

- I want: Time, current, heat.
- **My strategy:** $\tau$, then half full, then Ohm for the rest voltage.

**4. Which idea, and why?** The voltage of $R$ is what is still missing.

📖 **Not clear yet? Read:** [Lesson 13: A capacitor joins the circuit](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $V=\varepsilon(1-e^{-t/\tau})$, $\tau=RC=2$ s.

**Step 1.** $e^{-t/\tau}=\dfrac12$: $t=\tau\ln2$.

**Step 2.** $I=\dfrac{12-6}{10^6}$.

**Step 3.** Heat $=\dfrac12CV^2$.

**✅ Answer.** $1.39$ s; $6$ μA; $144$ μJ

**🔍 Does it make sense?** $2\cdot0.693=1.39$; $\dfrac12\cdot2\cdot144=144$. ✓

**🩺 Where students slip.** Taking $1$ s because it is half of $\tau$.

</details>

---

<a id="a2"></a>
### A2 · Bridge out of balance

![A2 Bridge out of balance](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A–P: $2$, P–B: $6$, A–Q: $2$, Q–B: $1$, P–Q: $2$ (Ω), $10$ V between A and B. Find the current from P to Q and the total resistance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A bridge with different ratios: the middle branch carries current.

**2. What do the words tell me?**

- $\dfrac26\ne\dfrac21$ → not balanced

**3. What do I want, and what is my plan?**

- I want: Middle current, total resistance.
- **My strategy:** Two unknown potentials, two point rules.

**4. Which idea, and why?** **Potentials** need fewer unknowns than currents.

📖 **Not clear yet? Read:** [Lesson 9: Kirchhoff: walk around once](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** Two unknown potentials $x$ (P), $y$ (Q). $V_B=0$.

**Step 1.** $\dfrac{x-10}2+\dfrac x6+\dfrac{x-y}2=0$ and $\dfrac{y-10}2+y+\dfrac{y-x}2=0$.

**Step 2.** $x=6$ V, $y=4$ V.

**Step 3.** Total current $\dfrac{4}2+\dfrac62=5$ A.

**✅ Answer.** $1$ A; $2$ Ω

**🔍 Does it make sense?** P: $2=1+1$; Q: $3+1=4$. ✓

**🩺 Where students slip.** Testing for balance and then leaving the middle out anyway.

</details>

---

<a id="a3"></a>
### A3 · Cone

![A3 Cone](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A piece of a cone has the length $L$ and the end radii $a$ and $b$. Find its resistance along the axis.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** The cross-section changes along the way.

**2. What do the words tell me?**

- cone → radius grows evenly

**3. What do I want, and what is my plan?**

- I want: The resistance.
- **My strategy:** One thin slice, change the variable to $r$, integrate.

**4. Which idea, and why?** Slices lie **in series**.

📖 **Not clear yet? Read:** [Lesson 3: Why wires resist](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** Slices: $dR=\dfrac{\rho\thinspace dx}{\pi r^2}$, $r=a+(b-a)\dfrac xL$.

**Step 1.** $dx=\dfrac L{b-a}dr$.

**Step 2.** $R=\dfrac{\rho L}{\pi(b-a)}\left(\dfrac1a-\dfrac1b\right)$.

**✅ Answer.** $\dfrac{\rho L}{\pi ab}$

**🔍 Does it make sense?** $a=b$: $\dfrac{\rho L}{\pi a^2}$. ✓

**🩺 Where students slip.** Taking the mean radius $\dfrac{a+b}2$. The result is the **geometric** mean.

</details>

---

<a id="a4"></a>
### A4 · From inside to outside

![A4 From inside to outside](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* The space between two metal balls with the radii $a$ and $b$ is filled with a material $\rho$. Find the resistance between them. What remains for $b\to\infty$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** The current spreads from a small ball in all directions.

**2. What do the words tell me?**

- two balls → shells with area $4\pi r^2$

**3. What do I want, and what is my plan?**

- I want: $R$, and the limit.
- **My strategy:** Resistance of a thin shell, integrate.

**4. Which idea, and why?** Shells lie in series, each larger than the one before.

📖 **Not clear yet? Read:** [Lesson 3: Why wires resist](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Shells with the area $4\pi r^2$.

**Step 1.** $R=\displaystyle\int_a^b\frac{\rho\thinspace dr}{4\pi r^2}$.

**✅ Answer.** $\dfrac\rho{4\pi}\left(\dfrac1a-\dfrac1b\right)$; $\dfrac\rho{4\pi a}$

**🔍 Does it make sense?** $b=a$: $0$. ✓

**🩺 Where students slip.** Expecting an infinite value for $b\to\infty$. The area grows so fast that the far parts hardly count.

</details>

---

<a id="a5"></a>
### A5 · Wire circle

![A5 Wire circle](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A wire of $16$ Ω is bent to a circle. Find the resistance between (a) opposite points (b) points a quarter of the circle apart (c) points at the angle $\theta$ (radian).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** The current can go both ways round a circle.

**2. What do the words tell me?**

- two points on a ring → two arcs in parallel

**3. What do I want, and what is my plan?**

- I want: Three resistances.
- **My strategy:** Share $16$ Ω by the angle.

**4. Which idea, and why?** $R\propto$ length.

📖 **Not clear yet? Read:** [Lesson 12: Networks that look terrible](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Two arcs in parallel.

**Step 1.** (a) $8\parallel8$ (b) $4\parallel12$.

**Step 2.** (c) $R_1=\dfrac{16\theta}{2\pi}$, $R_2=16-R_1$.

**✅ Answer.** (a) $4$ Ω (b) $3$ Ω (c) $\dfrac{4\theta(2\pi-\theta)}{\pi^2}$ Ω

**🔍 Does it make sense?** $\theta=\pi$: $4$. $\theta=\dfrac\pi2$: $3$. ✓

**🩺 Where students slip.** Using only the shorter arc.

</details>

---

<a id="a6"></a>
### A6 · Matching: cube

![A6 Matching: cube](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Twelve wires $R$ form a cube. Match the pairs of corners (P) ends of an edge (Q) ends of a face diagonal (R) ends of the space diagonal with (1) $\dfrac34R$ (2) $\dfrac56R$ (3) $\dfrac7{12}R$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** A cube of wires, three pairs of corners.

**2. What do the words tell me?**

- symmetry → corners with equal potential

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** Space diagonal by groups; order by distance.

**4. Which idea, and why?** **Equal potential** points may be joined.

📖 **Not clear yet? Read:** [Lesson 12: Networks that look terrible](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** The farther apart, the larger. For the space diagonal: $3$, $6$, $3$ wires.

**Step 1.** Space diagonal: $\dfrac R3+\dfrac R6+\dfrac R3$.

**Step 2.** Face diagonal: the four corners on the mirror plane have $\dfrac V2$.

**✅ Answer.** **P→3, Q→1, R→2**

**🔍 Does it make sense?** $0.58\lt0.75\lt0.83$. ✓

**🩺 Where students slip.** Forgetting that current also uses the far edges.

</details>

---

<a id="a7"></a>
### A7 · Fuse wire

![A7 Fuse wire](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A fuse wire melts at $5$ A. Which current melts a wire of the same metal with the double radius and the double length? (heat leaves through the surface)

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** A wire gets as hot as its surface allows.

**2. What do the words tell me?**

- "melts at" → heat made = heat lost

**3. What do I want, and what is my plan?**

- I want: The new current.
- **My strategy:** Both sides with $r$ and $L$, compare.

**4. Which idea, and why?** Loss goes with the **surface**, not with the volume.

📖 **Not clear yet? Read:** [Lesson 6: Heat and light](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Heat made: $\dfrac{I^2\rho L}{\pi r^2}$. Heat lost: $\propto2\pi rL$.

**Step 1.** $I^2\propto r^3$, $L$ drops out.

**Step 2.** $I=5\cdot2^{3/2}$.

**✅ Answer.** $14$ A

**🔍 Does it make sense?** $5\cdot2.83=14.1$. ✓

**🩺 Where students slip.** Taking $I\propto r^2$ (equal current density).

</details>

---

<a id="a8"></a>
### A8 · After the switch

![A8 After the switch](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* At $18$ V lie in parallel: a chain $6$ Ω, $3$ Ω and a chain $6$ μF, $3$ μF (both from plus to minus). How much charge flows through a switch that joins the two middle points?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A switch joins two points. Charge jumps until a new balance is reached.

**2. What do the words tell me?**

- "how much charge flows" → before and after

**3. What do I want, and what is my plan?**

- I want: The charge.
- **My strategy:** Charge of the island between the capacitors in both states.

**4. Which idea, and why?** The island can get charge **only through the switch**.

📖 **Not clear yet? Read:** [Lesson 13: A capacitor joins the circuit](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Look at the island between the capacitors before and after.

**Step 1.** Before: $C=2$ μF, $36$ μC on each. Island: $-36+36=0$.

**Step 2.** After: middle at $18\cdot\dfrac39=6$ V. $6$ μF has $12$ V: $72$ μC. $3$ μF has $6$ V: $18$ μC.

**Step 3.** Island: $-72+18=-54$ μC.

**✅ Answer.** $54$ μC, from the capacitors to the resistors

**🔍 Does it make sense?** $12+6=18$ V; $6\cdot12=72$, $3\cdot6=18$. ✓

**🩺 Where students slip.** Subtracting $36$ from $72$ only.

</details>

---

<a id="a9"></a>
### A9 · RC with two resistors

![A9 RC with two resistors](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Passage)* $12$ V, $3$ kΩ in series, then $6$ kΩ parallel to $5$ μF (empty). (1) Find the battery current directly after switching on. (2) Find the final voltage of the capacitor. (3) Find the time constant.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** A capacitor sits beside a resistor. Three moments of its life.

**2. What do the words tell me?**

- "directly after", "final" → wire, then cut

**3. What do I want, and what is my plan?**

- I want: Current, voltage, $\tau$.
- **My strategy:** Draw the circuit for each moment.

**4. Which idea, and why?** $\tau$ needs the resistance **seen by the capacitor**.

📖 **Not clear yet? Read:** [Lesson 13: A capacitor joins the circuit](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** First a wire, at the end a cut. $\tau=r'C$ with the battery replaced by a wire.

**Step 1.** (1) The capacitor bridges the $6$ kΩ: $\dfrac{12}{3000}$.

**Step 2.** (2) $12\cdot\dfrac69$.

**Step 3.** (3) $3\parallel6=2$ kΩ.

**✅ Answer.** (1) $4$ mA (2) $8$ V (3) $10$ ms

**🔍 Does it make sense?** $2000\cdot5\times10^{-6}=0.01$ s. ✓

**🩺 Where students slip.** Using $3$ kΩ or $9$ kΩ for $\tau$.

</details>

---

<a id="a10"></a>
### A10 · Not Ohm

![A10 Not Ohm](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A part has the voltage $V=I^2$ (V, A). It is joined in series with $3$ Ω to $10$ V. Find the current and the power of the part.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A part does not obey Ohm. The loop rule still holds.

**2. What do the words tell me?**

- $V=I^2$ → no fixed $R$

**3. What do I want, and what is my plan?**

- I want: Current and power.
- **My strategy:** Sum of the voltages $=10$, quadratic.

**4. Which idea, and why?** **Energy** is conserved for every part.

📖 **Not clear yet? Read:** [Lesson 4: Hot wires and bent graphs](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Kirchhoff's rule holds for every part, Ohm's law not.

**Step 1.** The voltages in series add: $V+3I=10$ with $V=I^2$.

**Step 2.** $I^2+3I-10=0$: $(I-2)(I+5)=0$: $I=2$ A.

**Step 3.** $V=4$ V, $P=VI=8$ W.

**✅ Answer.** $2$ A; $8$ W

**🔍 Does it make sense?** $4+6=10$; $4\cdot2=8$. ✓

**🩺 Where students slip.** Giving the part a fixed resistance.

</details>

---

<a id="a11"></a>
### A11 · Small voltages

![A11 Small voltages](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A wire of $10$ m and $20$ Ω is joined with $480$ Ω to $5$ V. At which length is a thermocouple with $10$ mV balanced? Why is the $480$ Ω needed?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

How much voltage lies on one metre of the wire with and without the large resistor?

📖 **Not clear yet? Read:** [Lesson 11: Meters that do not disturb](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Current, voltage per metre, length.

> **Key idea.** First the current, then the voltage per metre.

**Step 1.** $I=\dfrac5{500}=10$ mA, wire: $0.2$ V, $0.02$ V/m.

**Step 2.** $l=\dfrac{0.01}{0.02}$.

**✅ Answer.** $0.5$ m. Without it: $0.5$ V/m, balance at $2$ cm, not exact

**🔍 Does it make sense?** $0.02\cdot0.5=0.01$. ✓

**🩺 Where students slip.** Taking $5$ V for the wire.

</details>

---

<a id="a12"></a>
### A12 · Replacement source

![A12 Replacement source](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $20$ V, $4$ Ω in series, then $6$ Ω across. A resistor $R$ is joined to the ends of the $6$ Ω. For which $R$ does it get the greatest power, and how much?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Hide $R$. What would a voltmeter show there, and what resistance would be seen from there?

📖 **Not clear yet? Read:** [Lesson 12: Networks that look terrible](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Open voltage, inner resistance, $\dfrac{\varepsilon^2}{4r}$.

> **Key idea.** Everything except $R$ acts like one cell.

**Step 1.** Open voltage: $20\cdot\dfrac6{10}=12$ V.

**Step 2.** Inner resistance: $4\parallel6=2.4$ Ω.

**Step 3.** $P=\dfrac{12^2}{4\cdot2.4}$.

**✅ Answer.** $2.4$ Ω; $15$ W

**🔍 Does it make sense?** $\dfrac{144}{9.6}=15$. ✓

**🩺 Where students slip.** Answering $4$ Ω or $6$ Ω.

</details>

---

<a id="a13"></a>
### A13 · Thick and thin

![A13 Thick and thin](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* A steady current flows through a wire that becomes thinner and thinner. Which are larger in the thin part? (A) current (B) drift speed (C) electric field (D) heat per second and metre.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Which quantity must be the same in every cross-section?

📖 **Not clear yet? Read:** [Lesson 2: The slow march of the electrons](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Write the others with $I$ and $A$.

> **Key idea.** $I$ is the same everywhere. $A$ is smaller.

**Step 1.** $v_d=\dfrac I{neA}$, $E=\dfrac{\rho I}A$, heat per metre $\dfrac{I^2\rho}A$.

**✅ Answer.** **B, C, D**

**🔍 Does it make sense?** All three contain $\dfrac1A$. ✓

**🩺 Where students slip.** Thinking that the current gets squeezed out.

</details>

---

<a id="a14"></a>
### A14 · Temperature of a wire

![A14 Temperature of a wire](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A wire has $20$ Ω in the cold and $\alpha=4\times10^{-3}$ per K. It is joined to $100$ V and loses $1$ W per kelvin above the surroundings. Which excess temperature does it reach?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Which resistance does the wire have when it is hot?

📖 **Not clear yet? Read:** [Lesson 4: Hot wires and bent graphs](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Power with $R(\theta)$ = loss, quadratic.

> **Key idea.** Heat made = heat lost, with the **hot** resistance.

**Step 1.** $\dfrac{100^2}{20(1+0.004\theta)}=\theta$.

**Step 2.** $0.004\theta^2+\theta-500=0$.

**✅ Answer.** $250$ K (then $40$ Ω and $250$ W)

**🔍 Does it make sense?** $20\cdot2=40$ Ω, $\dfrac{10^4}{40}=250$ W. ✓

**🩺 Where students slip.** Calculating with the cold resistance: $500$ K.

</details>

---

<a id="a15"></a>
### A15 · Cables of the space station

![A15 Cables of the space station](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Solar panels give $120$ kW at $160$ V. The copper cable is $20$ m long (both ways together) and may lose $1\thinspace \%$. Find the needed cross-section. How would it change at $28$ V?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

How large is the current, and how many volts may be lost?

📖 **Not clear yet? Read:** [Lesson 6: Heat and light](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** $I$, allowed $R$, area; then compare the voltages squared.

> **Key idea.** Loss of voltage $1\thinspace \%$: $R=\dfrac{0.01V}I$.

**Step 1.** $I=750$ A, $R=\dfrac{1.6}{750}=2.1$ mΩ.

**Step 2.** $A=\dfrac{\rho L}R$. For fixed power $A\propto\dfrac1{V^2}$.

**✅ Answer.** $1.6\times10^{-4}$ m² $=160$ mm²; $33$ times as much

**🔍 Does it make sense?** $\dfrac{1.7\times10^{-8}\cdot20}{2.13\times10^{-3}}=1.6\times10^{-4}$; $\left(\dfrac{160}{28}\right)^2=33$. ✓

**🩺 Where students slip.** Expecting a factor $\dfrac{160}{28}$ only.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
