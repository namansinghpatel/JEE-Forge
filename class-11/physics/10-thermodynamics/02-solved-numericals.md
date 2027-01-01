# Thermodynamics — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\Delta U=Q-W$. $Q$ is the heat **taken in**, $W$ the work done **by** the gas. $R=8.3$ J/(mol K). Gases are ideal, changes are slow (reversible) unless stated. (Chemistry writes $\Delta U=q+w$ with the work done **on** the gas: $w=-W$.)

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) First law · [B2](#b2) Signs · [B3](#b3) Constant pressure · [B4](#b4) Constant temperature · [B5](#b5) Heating in a closed vessel · [B6](#b6) Heating with a free piston · [B7](#b7) Adiabatic expansion · [B8](#b8) Work from inside · [B9](#b9) Engine · [B10](#b10) Best possible engine · [B11](#b11) Refrigerator · [B12](#b12) Best possible refrigerator · [B13](#b13) Into empty space · [B14](#b14) Rectangle · [B15](#b15) Steeper

**🟡 Medium** — [M1](#m1) Two ways · [M2](#m2) Strong compression · [M3](#m3) Which way gives most work? · [M4](#m4) Triangle · [M5](#m5) Line through the origin · [M6](#m6) pV squared · [M7](#m7) Two steps · [M8](#m8) Colder sink · [M9](#m9) Engines in a row · [M10](#m10) Boiling one gram · [M11](#m11) Making ice · [M12](#m12) Where does the heat go? · [M13](#m13) Burst tyre · [M14](#m14) Volume like T squared · [M15](#m15) Entropy of melting

**🔴 Advanced** — [A1](#a1) Cycle with a hidden turn · [A2](#a2) Petrol engine · [A3](#a3) Piston between two gases · [A4](#a4) Statements about cycles · [A5](#a5) Matching: molar heat · [A6](#a6) Work from two bodies · [A7](#a7) Engine in space · [A8](#a8) Air gets colder with height · [A9](#a9) Suddenly doubled pressure · [A10](#a10) Two isotherms, two volumes · [A11](#a11) Heating a house cleverly · [A12](#a12) Measuring gamma · [A13](#a13) From heat capacity to process · [A14](#a14) Entropy grows · [A15](#a15) Three steps

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · First law

![B1 First law](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

A gas takes in $500$ J of heat and does $200$ J of work. Find $\Delta U$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- "takes in heat" → $Q=+500$ J
- "does work" → $W=+200$ J

**2. Which idea, and why?** **First law:** what comes in and does not go out as work stays inside.

📖 **Not clear yet? Read:** [Lesson 1: The energy account of a gas](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $\Delta U=Q-W=500-200=+300$ J.

**✅ Answer.** $+300$ J

**🔍 Does it make sense?** Income $500$, expenses $200$: $300$ more in the account. ✓

</details>

---

<a id="b2"></a>
### B2 · Signs

![B2 Signs](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

$300$ J of work are done **on** a gas. It gives off $100$ J of heat. Find $\Delta U$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- "done **on** a gas" → $W$ (by the gas) is negative
- "gives off heat" → $Q$ is negative

**2. Which idea, and why?** **First law** with signs. First set the signs, then calculate.

📖 **Not clear yet? Read:** [Lesson 1: The energy account of a gas](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $W=-300$ J, $Q=-100$ J.

**Step 2.** $\Delta U=-100-(-300)=+200$ J.

**✅ Answer.** $+200$ J

**🔍 Does it make sense?** $300$ J came in as work, $100$ J left as heat. ✓

**🩺 Where students slip.** Calculating $-100-300=-400$.

</details>

---

<a id="b3"></a>
### B3 · Constant pressure

![B3 Constant pressure](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

A gas expands at $10^5$ Pa from $2$ litres to $5$ litres. Find the work it does.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- "expands at $10^5$ Pa" → constant pressure
- litres → $10^{-3}\ \mathrm{m^3}$

**2. Which idea, and why?** **Work** is the area under a level line: $p\Delta V$.

📖 **Not clear yet? Read:** [Lesson 2: Work is an area](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $\Delta V=3\times10^{-3}\ \mathrm{m^3}$.

**Step 2.** $W=10^5(3\times10^{-3})=300$ J.

**✅ Answer.** $300$ J

**🔍 Does it make sense?** Rule: $1$ litre at $1$ atm is $100$ J. ✓

</details>

---

<a id="b4"></a>
### B4 · Constant temperature

![B4 Constant temperature](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

$1$ mol of an ideal gas at $300$ K doubles its volume slowly at constant temperature. Find work and heat.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "slowly at constant temperature" → isothermal: $\Delta U=0$
- "doubles its volume" → $\ln2$

**2. Which idea, and why?** **The pressure falls on the way**, so the area is a logarithm.

📖 **Not clear yet? Read:** [Lesson 4: Constant temperature: slowly, in a water bath](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $W=nRT\ln\dfrac{V_2}{V_1}=1(8.3)(300)(0.693)=1.73\times10^3$ J.

**Step 2.** $\Delta U=0$, so $Q=W$.

**✅ Answer.** $1.73\times10^3$ J each

**🔍 Does it make sense?** At constant pressure it would be $RT=2490$ J. Less is right. ✓

</details>

---

<a id="b5"></a>
### B5 · Heating in a closed vessel

![B5 Heating in a closed vessel](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

$2$ mol of a diatomic gas are heated by $50$ K at constant volume. Find the heat.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- "constant volume" → no work, $C_V$
- "diatomic" → $C_V=\dfrac52R$

**2. Which idea, and why?** **All heat goes inside:** $Q=\Delta U=nC_V\Delta T$.

📖 **Not clear yet? Read:** [Lesson 3: Heating with a fixed or a free lid](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $Q=2\cdot\dfrac52(8.3)(50)=2075$ J.

**✅ Answer.** $2075$ J

**🔍 Does it make sense?** A monatomic gas would need only $1245$ J. ✓

</details>

---

<a id="b6"></a>
### B6 · Heating with a free piston

![B6 Heating with a free piston](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

The same gas is heated by $50$ K at constant pressure. Find heat and work.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- "constant pressure" → the piston moves: $C_p=\dfrac72R$

**2. Which idea, and why?** **Heat pays for two things:** more internal energy and work.

📖 **Not clear yet? Read:** [Lesson 3: Heating with a fixed or a free lid](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $Q=2\cdot\dfrac72(8.3)(50)=2905$ J.

**Step 2.** $W=p\Delta V=nR\Delta T=2(8.3)(50)=830$ J.

**✅ Answer.** $2905$ J; $830$ J

**🔍 Does it make sense?** $2905-830=2075$ J, as in B5. ✓

</details>

---

<a id="b7"></a>
### B7 · Adiabatic expansion

![B7 Adiabatic expansion](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

A monatomic gas at $1200$ K expands without heat exchange to $8$ times its volume. Find the temperature.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- "without heat exchange" → adiabatic
- $T$ and $V$ given → take $TV^{\gamma-1}$
- "monatomic" → $\gamma=\dfrac53$

**2. Which idea, and why?** **The gas pays the work from its own energy**, so it gets colder.

📖 **Not clear yet? Read:** [Lesson 5: No heat: the quick push](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $\gamma-1=\dfrac23$.

**Step 2.** $T_2=\dfrac{1200}{8^{2/3}}=\dfrac{1200}4=300$ K.

**✅ Answer.** $300$ K

**🔍 Does it make sense?** $8^{2/3}=(\sqrt[3]8)^2=4$. ✓

</details>

---

<a id="b8"></a>
### B8 · Work from inside

![B8 Work from inside](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

$1$ mol of a monatomic gas cools by $100$ K in an adiabatic expansion. Find the work it does.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "adiabatic" → $Q=0$, so $W=-\Delta U$
- "cools by $100$ K" → $\Delta U$ from $C_V$

**2. Which idea, and why?** **First law without heat.**

📖 **Not clear yet? Read:** [Lesson 2: Work is an area](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $\Delta U=\dfrac32(8.3)(-100)=-1245$ J.

**Step 2.** $W=+1245$ J.

**✅ Answer.** $1245$ J

**🔍 Does it make sense?** Cooling pays for the work: signs fit. ✓

</details>

---

<a id="b9"></a>
### B9 · Engine

![B9 Engine](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

An engine takes $1000$ J from the hot side and gives $700$ J to the cold side. Find work and efficiency.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- "takes from the hot side" → $Q_{in}=1000$ J
- "gives to the cold side" → waste heat

**2. Which idea, and why?** **Cycle:** $\Delta U=0$, so $W=Q_1-Q_2$.

📖 **Not clear yet? Read:** [Lesson 8: Engines: never everything](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $W=1000-700=300$ J.

**Step 2.** $\eta=\dfrac{300}{1000}=30\%$.

**✅ Answer.** $300$ J; $30\thinspace \%$

**🔍 Does it make sense?** Below $100\%$, as always. ✓

</details>

---

<a id="b10"></a>
### B10 · Best possible engine

![B10 Best possible engine](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Find the greatest efficiency between $500$ K and $300$ K.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "greatest efficiency between" two temperatures → Carnot

**2. Which idea, and why?** **No engine is better:** $\eta=1-\dfrac{T_2}{T_1}$.

📖 **Not clear yet? Read:** [Lesson 8: Engines: never everything](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $\eta=1-\dfrac{300}{500}=0.4=40\%$.

**✅ Answer.** $40\thinspace \%$

**🔍 Does it make sense?** A colder sink would give more. ✓

</details>

---

<a id="b11"></a>
### B11 · Refrigerator

![B11 Refrigerator](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

A refrigerator takes $600$ J from the inside and needs $200$ J of work. Find its coefficient of performance and the heat given to the room.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- "takes from the inside" → useful heat $Q_2$
- "heat given to the room" → $Q_2+W$

**2. Which idea, and why?** **Energy balance:** everything that goes in comes out at the back.

📖 **Not clear yet? Read:** [Lesson 9: Refrigerators: heat uphill](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $\beta=\dfrac{600}{200}=3$.

**Step 2.** $Q_1=600+200=800$ J.

**✅ Answer.** $3$; $800$ J

**🔍 Does it make sense?** The back of a refrigerator is warm. ✓

</details>

---

<a id="b12"></a>
### B12 · Best possible refrigerator

![B12 Best possible refrigerator](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Find the greatest coefficient of performance between $260$ K (inside) and $300$ K.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "greatest coefficient" → Carnot refrigerator

**2. Which idea, and why?** $\beta_{max}=\dfrac{T_2}{T_1-T_2}$, with the **cold** temperature on top.

📖 **Not clear yet? Read:** [Lesson 9: Refrigerators: heat uphill](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $\beta=\dfrac{260}{300-260}=6.5$.

**✅ Answer.** $6.5$

**🔍 Does it make sense?** A smaller difference makes it easier. ✓

</details>

---

<a id="b13"></a>
### B13 · Into empty space

![B13 Into empty space](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

An ideal gas in an insulated vessel expands into a vacuum. What happens to its temperature?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "insulated" → $Q=0$
- "into a vacuum" → nothing to push: $W=0$

**2. Which idea, and why?** **First law:** nothing in, nothing out, so $U$ stays. For an ideal gas $U$ depends only on $T$.

📖 **Not clear yet? Read:** [Lesson 12: Why it never runs backwards](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $\Delta U=0-0=0$.

**Step 2.** $T$ stays the same.

**✅ Answer.** It stays the same

**🔍 Does it make sense?** The molecules do not get slower just because there is more room. ✓

**🩺 Where students slip.** Using $TV^{\gamma-1}$. This is not a slow change.

</details>

---

<a id="b14"></a>
### B14 · Rectangle

![B14 Rectangle](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

A gas goes clockwise around a rectangle in the $p$–$V$ diagram: $p$ between $10^5$ and $3\times10^5$ Pa, $V$ between $1$ and $3$ litres. Find the work per cycle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "rectangle", "per cycle" → enclosed area
- "clockwise" → positive

**2. Which idea, and why?** **Work of a cycle** = area inside.

📖 **Not clear yet? Read:** [Lesson 2: Work is an area](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** Height $2\times10^5$ Pa, width $2\times10^{-3}\ \mathrm{m^3}$.

**Step 2.** $W=2\times10^5(2\times10^{-3})=+400$ J.

**✅ Answer.** $+400$ J

**🔍 Does it make sense?** Above: $+600$ J, below on the way back: $-200$ J. Sum $400$. ✓

</details>

---

<a id="b15"></a>
### B15 · Steeper

![B15 Steeper](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

At one point of the $p$–$V$ diagram an isotherm and an adiabat of a diatomic gas cross. Compare their slopes.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- "compare their slopes" → differentiate $p(V)$
- "diatomic" → $\gamma=1.4$

**2. Which idea, and why?** Along the adiabat the gas also cools, so $p$ falls faster.

📖 **Not clear yet? Read:** [Lesson 6: The four curves in one picture](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $pV=c$: slope $-\dfrac pV$.

**Step 2.** $pV^\gamma=c$: slope $-\gamma\dfrac pV$.

**Step 3.** Ratio $\gamma=1.4$.

**✅ Answer.** The adiabat is $1.4$ times as steep

**🔍 Does it make sense?** Always $\gamma\gt 1$: the adiabat is always steeper. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Two ways

![M1 Two ways](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

A gas goes from $i$ to $f$. On way 1 it takes in $50$ J and does $20$ J of work. On way 2 it takes in $36$ J. Find the work on way 2. On the way back from $f$ to $i$, $13$ J of work are done on the gas. Find the heat.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- "from $i$ to $f$", two ways → same $\Delta U$
- "on the way back" → $\Delta U$ changes its sign
- "work done on the gas" → $W=-13$ J

**2. Which idea, and why?** **$U$ belongs to the state.** $Q$ and $W$ belong to the way.

**3. My strategy.** $\Delta U$ from way 1. Use it for way 2 and, with a minus, for the way back.

📖 **Not clear yet? Read:** [Lesson 2: Work is an area](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

**Step 1.** Way 1: $\Delta U=50-20=30$ J.

**Step 2.** Way 2: $W=36-30=6$ J.

**Step 3.** Back: $Q=\Delta U+W=-30-13=-43$ J: given off.

**✅ Answer.** $6$ J; $43$ J are given off

**🔍 Does it make sense?** Round trip 1 + back: $Q=50-43=7$, $W=20-13=7$. Equal. ✓

**🩺 Where students slip.** Taking $W$ to be the same on both ways.

</details>

---

<a id="m2"></a>
### M2 · Strong compression

![M2 Strong compression](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

A diatomic gas is compressed adiabatically to $\dfrac1{32}$ of its volume. By which factors do temperature and pressure grow?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- "adiabatically" and a ratio of volumes → $TV^{\gamma-1}$, $pV^\gamma$
- $\dfrac1{32}$ → $32=2^5$ fits to $\gamma=\dfrac75$

**2. Which idea, and why?** **Two of the three forms**, each with $V$.

**3. My strategy.** Exponents $\dfrac25$ and $\dfrac75$ on $2^5$.

📖 **Not clear yet? Read:** [Lesson 5: No heat: the quick push](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

**Step 1.** $T$: $32^{2/5}=2^2=4$.

**Step 2.** $p$: $32^{7/5}=2^7=128$.

**✅ Answer.** $4$; $128$

**🔍 Does it make sense?** $pV=nRT$: $\dfrac{128}{32}=4$. ✓

**🩺 Where students slip.** Using $pV=$ constant: $32$.

</details>

---

<a id="m3"></a>
### M3 · Which way gives most work?

![M3 Which way gives most work?](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

A monatomic gas goes from $(p_0,V_0)$ to the volume $2V_0$ (a) at constant pressure (b) at constant temperature (c) adiabatically. Find the work in units of $p_0V_0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "from the same point to $2V_0$" → three curves with the same start and end volume
- "in units of $p_0V_0$" → set $p_0V_0=1$

**2. Which idea, and why?** **Work is the area.** The higher the curve, the more work.

**3. My strategy.** Order first by looking at the curves. Then calculate each area.

📖 **Not clear yet? Read:** [Lesson 3: Heating with a fixed or a free lid](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

**Step 1.** (a) $p_0(2V_0-V_0)=1$.

**Step 2.** (b) $\ln2=0.69$.

**Step 3.** (c) $p_2V_2=2\cdot2^{-5/3}=2^{-2/3}=0.63$, $W=\dfrac{1-0.63}{2/3}=0.56$.

**✅ Answer.** (a) $1$ (b) $0.69$ (c) $0.56$

**🔍 Does it make sense?** $1\gt 0.69\gt 0.56$: the order of the curves. ✓

**🩺 Where students slip.** Some notes say the adiabatic work is the largest. The curve lies lowest, so it is the smallest.

</details>

---

<a id="m4"></a>
### M4 · Triangle

![M4 Triangle](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

A gas goes from $A(p_0,V_0)$ to $B(2p_0,V_0)$, then in a straight line to $C(p_0,2V_0)$ and back to $A$. Find the work of each part and of the cycle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "back to $A$" → cycle
- "straight line" → mean pressure × $\Delta V$

**2. Which idea, and why?** **Area with sign:** right is plus, left is minus.

**3. My strategy.** Three parts, then the sum. Check with the triangle.

📖 **Not clear yet? Read:** [Lesson 7: Round trips](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

**Step 1.** $AB$: $\Delta V=0$, $W=0$.

**Step 2.** $BC$: mean $\dfrac{2+1}2p_0$, $\Delta V=V_0$: $1.5p_0V_0$.

**Step 3.** $CA$: $-p_0V_0$.

**Step 4.** Sum: $0.5p_0V_0$.

**✅ Answer.** $0$, $1.5p_0V_0$, $-p_0V_0$; together $0.5p_0V_0$

**🔍 Does it make sense?** Triangle: $\tfrac12\cdot p_0\cdot V_0$. ✓

**🩺 Where students slip.** Forgetting the sign on the way back.

</details>

---

<a id="m5"></a>
### M5 · Line through the origin

![M5 Line through the origin](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

A monatomic gas expands so that $p=kV$. Find its molar heat capacity.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- $p=kV$ → a new process, neither constant $p$ nor $V$
- "molar heat capacity" → $C=\dfrac{dQ}{n\thinspace dT}$

**2. Which idea, and why?** **First law for a small step:** $dQ=nC_VdT+p\thinspace dV$.

**3. My strategy.** Express $p\thinspace dV$ by $dT$ with the gas law.

📖 **Not clear yet? Read:** [Lesson 10: One formula for all ways](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

**Step 1.** $pV=kV^2=nRT$, so $2kV\thinspace dV=nR\thinspace dT$.

**Step 2.** $p\thinspace dV=kV\thinspace dV=\dfrac{nR}2dT$.

**Step 3.** $C=\dfrac32R+\dfrac R2=2R$.

**✅ Answer.** $2R$

**🔍 Does it make sense?** Between $C_V=1.5R$ and $C_p=2.5R$. The pressure grows, so it lies between. ✓

**🩺 Where students slip.** Using $C_p$ or $C_V$. They belong to constant $p$ or $V$ only.

</details>

---

<a id="m6"></a>
### M6 · pV squared

![M6 pV squared](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

A monatomic gas follows $pV^2=$ constant. Find its molar heat capacity. Does it cool when it expands?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- $pV^2$ constant → $n=2$
- "does it cool" → look at $TV$

**2. Which idea, and why?** **General formula** $C=C_V+\dfrac R{1-n}$.

**3. My strategy.** Put in $n=2$. Then replace $p$ by $\dfrac{nRT}V$ to see how $T$ changes.

📖 **Not clear yet? Read:** [Lesson 10: One formula for all ways](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

**Step 1.** $C=\dfrac32R+\dfrac R{1-2}=\dfrac R2$.

**Step 2.** $pV^2=(pV)V\propto TV$ is constant.

**Step 3.** $V$ grows, $T$ falls: it cools. With $C\gt 0$ and $\Delta T\lt 0$ heat is given off.

**✅ Answer.** $\dfrac R2$; yes. It cools, so it gives off heat although it expands

**🔍 Does it make sense?** $n=2\gt \gamma$: steeper than an adiabat, so heat must leave. ✓

**🩺 Where students slip.** Thinking that expansion always needs heat.

</details>

---

<a id="m7"></a>
### M7 · Two steps

![M7 Two steps](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

$1$ mol of a monatomic gas at $300$ K first doubles its volume at constant temperature, then it is heated at constant volume until the old pressure is reached. Find the total heat.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "first ..., then" → two separate steps
- "until the old pressure is reached" → gives the last temperature

**2. Which idea, and why?** **Each step has its own formula** for the heat.

**3. My strategy.** End temperature first. Then isothermal heat plus heat at constant volume.

📖 **Not clear yet? Read:** [Lesson 6: The four curves in one picture](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

**Step 1.** End: $p_0$ and $2V_0$: $T=2(300)=600$ K.

**Step 2.** Step 1: $RT\ln2=8.3(300)(0.693)=1726$ J.

**Step 3.** Step 2: $\dfrac32R(300)=3735$ J.

**Step 4.** $Q=5461$ J.

**✅ Answer.** $5.46\times10^3$ J

**🔍 Does it make sense?** Directly at constant pressure: $\dfrac52R(300)=6225$ J. Another way, other heat. ✓

**🩺 Where students slip.** Using $C_p$ for the whole way.

</details>

---

<a id="m8"></a>
### M8 · Colder sink

![M8 Colder sink](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

A Carnot engine has the efficiency $\dfrac16$. If the sink is made $62$ K colder, it becomes $\dfrac13$. Find both temperatures.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- two efficiencies → two equations
- "sink colder" → only $T_2$ changes

**2. Which idea, and why?** **Carnot:** $T_2=(1-\eta)T_1$.

**3. My strategy.** Write $T_2$ twice and subtract.

📖 **Not clear yet? Read:** [Lesson 8: Engines: never everything](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

**Step 1.** $T_2=\dfrac56T_1$ and $T_2-62=\dfrac23T_1$.

**Step 2.** Subtract: $62=\dfrac16T_1$, $T_1=372$ K.

**Step 3.** $T_2=\dfrac56(372)=310$ K.

**✅ Answer.** $372$ K and $310$ K

**🔍 Does it make sense?** $1-\dfrac{248}{372}=\dfrac13$. ✓

**🩺 Where students slip.** Changing the source instead of the sink.

</details>

---

<a id="m9"></a>
### M9 · Engines in a row

![M9 Engines in a row](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

A Carnot engine works between $900$ K and $T$, a second one uses its waste heat between $T$ and $400$ K. Find $T$ for (a) equal efficiencies (b) equal work.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- "uses its waste heat" → the heat $Q$ at $T$ is the same for both
- "equal efficiencies" → equal ratios
- "equal work" → equal differences

**2. Which idea, and why?** **Carnot:** $Q\propto T$, so $W\propto T_1-T_2$.

**3. My strategy.** Write each condition with $900$, $T$ and $400$.

📖 **Not clear yet? Read:** [Lesson 8: Engines: never everything](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

**Step 1.** (a) $\dfrac T{900}=\dfrac{400}T$, $T^2=360000$, $T=600$ K.

**Step 2.** (b) $900-T=T-400$, $T=650$ K.

**✅ Answer.** (a) $600$ K (b) $650$ K

**🔍 Does it make sense?** (a) geometric mean, (b) ordinary mean. ✓

**🩺 Where students slip.** Exchanging the two conditions.

</details>

---

<a id="m10"></a>
### M10 · Boiling one gram

![M10 Boiling one gram](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

$1$ g of water ($1$ cm³) boils at $1.013\times10^5$ Pa to $1671$ cm³ of steam. Find work and change of internal energy. ($L_v=2260$ J/g)

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "boils at ... Pa" → constant pressure and temperature
- $1\to1671\ \mathrm{cm^3}$ → work against the air

**2. Which idea, and why?** **First law:** the latent heat pays for work **and** internal energy.

**3. My strategy.** $W=p\Delta V$, $Q=mL_v$, subtract.

📖 **Not clear yet? Read:** [Lesson 12: Why it never runs backwards](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

**Step 1.** $\Delta V=1670\times10^{-6}\ \mathrm{m^3}$.

**Step 2.** $W=1.013\times10^5(1.67\times10^{-3})=169$ J.

**Step 3.** $\Delta U=2260-169=2091$ J.

**✅ Answer.** $169$ J; $2091$ J

**🔍 Does it make sense?** Most of the heat separates the molecules. ✓

**🩺 Where students slip.** Setting $\Delta U=0$ because the temperature is constant. That holds for ideal gases only.

</details>

---

<a id="m11"></a>
### M11 · Making ice

![M11 Making ice](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

A perfect refrigerator turns $1$ kg of water at $0\ ^\circ\text{C}$ into ice. The room has $27\ ^\circ\text{C}$. Find the least work.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- "perfect refrigerator", "least work" → Carnot
- "water at $0\ °$C into ice" → $Q_2=mL_f$

**2. Which idea, and why?** **$\dfrac{Q_2}W=\dfrac{T_2}{T_1-T_2}$** in kelvin.

**3. My strategy.** $Q_2$ first, then solve for $W$.

📖 **Not clear yet? Read:** [Lesson 9: Refrigerators: heat uphill](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

**Step 1.** $Q_2=3.36\times10^5$ J, $T_2=273$ K, $T_1=300$ K.

**Step 2.** $W=3.36\times10^5\cdot\dfrac{27}{273}=3.3\times10^4$ J.

**✅ Answer.** $3.3\times10^4$ J

**🔍 Does it make sense?** Only a tenth of the heat. Real machines need several times more. ✓

**🩺 Where students slip.** Using degrees Celsius: $T_2=0$.

</details>

---

<a id="m12"></a>
### M12 · Where does the heat go?

![M12 Where does the heat go?](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

A diatomic gas is heated at constant pressure. Which part of the heat becomes work, which part internal energy?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "constant pressure", "which part" → ratio of three heats

**2. Which idea, and why?** **$Q:\Delta U:W=C_p:C_V:R$** for the same $n\Delta T$.

**3. My strategy.** Put in the values of a diatomic gas and divide by $C_p$.

📖 **Not clear yet? Read:** [Lesson 3: Heating with a fixed or a free lid](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

**Step 1.** $C_p=\dfrac72R$, $C_V=\dfrac52R$.

**Step 2.** Work: $\dfrac R{\frac72R}=\dfrac27$. Internal energy: $\dfrac57$.

**✅ Answer.** $\dfrac27$ and $\dfrac57$

**🔍 Does it make sense?** $\dfrac27+\dfrac57=1$. ✓

**🩺 Where students slip.** Using the numbers of a monatomic gas ($\dfrac25$, $\dfrac35$).

</details>

---

<a id="m13"></a>
### M13 · Burst tyre

![M13 Burst tyre](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Air in a tyre has $4$ atm and $300$ K. The tyre bursts. Estimate the temperature of the air after the expansion to $1$ atm (treat it as a reversible adiabatic change).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "bursts" → fast, no time for heat
- pressures are given → the form with $T$ and $p$

**2. Which idea, and why?** **Adiabat:** $T\propto p^{(\gamma-1)/\gamma}$.

**3. My strategy.** Exponent $\dfrac{0.4}{1.4}=\dfrac27$, factor $\dfrac14$.

📖 **Not clear yet? Read:** [Lesson 5: No heat: the quick push](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

**Step 1.** $\left(\dfrac14\right)^{2/7}=0.673$.

**Step 2.** $T=300(0.673)=202$ K.

**✅ Answer.** $202$ K ($-71\ ^\circ\text{C}$)

**🔍 Does it make sense?** Air from a valve feels cold. ✓

**🩺 Where students slip.** Using $\dfrac pT=$ constant. The volume is not constant.

</details>

---

<a id="m14"></a>
### M14 · Volume like T squared

![M14 Volume like T squared](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

$1$ mol of an ideal gas is heated by $\Delta T$ so that $V\propto T^2$. Find the work.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- $V\propto T^2$ → a new process
- "heated by $\Delta T$" → the answer contains only $R\Delta T$

**2. Which idea, and why?** **$W=\displaystyle\int p\thinspace dV$**, with everything written in $T$.

**3. My strategy.** $p=\dfrac{RT}V$ and $dV$ from $V=aT^2$.

📖 **Not clear yet? Read:** [Lesson 10: One formula for all ways](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

**Step 1.** $dV=2aT\thinspace dT$.

**Step 2.** $p\thinspace dV=\dfrac{RT}{aT^2}2aT\thinspace dT=2R\thinspace dT$.

**Step 3.** $W=2R\Delta T$.

**✅ Answer.** $2R\Delta T$

**🔍 Does it make sense?** $V\propto T$ would give $R\Delta T$. The power $2$ gives the factor $2$. ✓

**🩺 Where students slip.** Using $W=R\Delta T$. That holds for constant pressure.

</details>

---

<a id="m15"></a>
### M15 · Entropy of melting

![M15 Entropy of melting](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

Find the change of entropy when $1$ kg of ice melts at $0\ ^\circ\text{C}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "melts at $0\ °$C" → constant temperature, heat $mL_f$

**2. Which idea, and why?** **$\Delta S=\dfrac QT$** with $T$ in kelvin.

**3. My strategy.** Heat ÷ $273$ K.

📖 **Not clear yet? Read:** [Lesson 12: Why it never runs backwards](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

**Step 1.** $\Delta S=\dfrac{3.36\times10^5}{273}=1.23\times10^3$ J/K.

**✅ Answer.** $1.23\times10^3$ J/K

**🔍 Does it make sense?** Positive: water is less ordered than ice. ✓

**🩺 Where students slip.** Dividing by $0\ ^\circ\text{C}$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Cycle with a hidden turn

![A1 Cycle with a hidden turn](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A monatomic gas goes from $(p_0,V_0)$ at constant volume to $(3p_0,V_0)$, in a straight line to $(p_0,3V_0)$ and at constant pressure back. Find the efficiency.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** The gas runs round a triangle. On the slanted side it first swallows heat and later gives some back.

**2. What do the words tell me?**

- "straight line" falling → the sign of $dQ$ may change on the way
- "efficiency" → only the heat taken **in** counts

**3. What do I want, and what is my plan?**

- I want: $\eta=\dfrac W{Q_{in}}$.
- **My strategy:** Find the point with $dQ=0$ on the slanted line. Add only positive heats.

**4. Which idea, and why?** **First law step by step:** $dQ=\tfrac32d(pV)+p\thinspace dV$.

📖 **Not clear yet? Read:** [Lesson 11: The hidden turning point](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

**Step 1.** With $v=\dfrac V{V_0}$: $p=(4-v)p_0$ and $pV=(4v-v^2)p_0V_0$.

**Step 2.** $dQ=\left[\tfrac32(4-2v)+(4-v)\right]p_0V_0dv=(10-4v)p_0V_0dv$: zero at $v=2.5$.

**Step 3.** Line, $1$ to $2.5$: $10(1.5)-2(6.25-1)=4.5p_0V_0$.

**Step 4.** Constant volume: $\tfrac32(3-1)p_0V_0=3p_0V_0$. Together $7.5p_0V_0$.

**Step 5.** $W=\tfrac12(2)(2)p_0V_0=2p_0V_0$, $\eta=\dfrac2{7.5}=26.7\%$.

**✅ Answer.** $\eta=\dfrac2{7.5}=26.7\thinspace \%$

**🔍 Does it make sense?** With $3+4=7$ you would get $28.6\%$, too good. ✓

**🩺 Where students slip.** Taking the total heat of the line, $4p_0V_0$. This hides heat that is given off.

</details>

---

<a id="a2"></a>
### A2 · Petrol engine

![A2 Petrol engine](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A cycle consists of two adiabats and two lines of constant volume. The volumes have the ratio $8:1$, $\gamma=1.4$. Find the efficiency.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** The cycle of a petrol engine: press together, burn, expand, let out.

**2. What do the words tell me?**

- "two adiabats" → no heat there
- "constant volume" → heat in and out only on these lines

**3. What do I want, and what is my plan?**

- I want: $\eta$ from the ratio $8$.
- **My strategy:** $\eta=1-\dfrac{Q_{out}}{Q_{in}}$, heats with $C_V$. Then link the temperatures by the adiabats.

**4. Which idea, and why?** **Adiabats:** both pairs of temperatures have the same ratio $8^{\gamma-1}$.

📖 **Not clear yet? Read:** [Lesson 8: Engines: never everything](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

**Step 1.** $Q_{in}=C_V(T_C-T_B)$, $Q_{out}=C_V(T_D-T_A)$.

**Step 2.** $T_B=8^{0.4}T_A$, $T_C=8^{0.4}T_D$, so $T_C-T_B=8^{0.4}(T_D-T_A)$.

**Step 3.** $\eta=1-8^{-0.4}=1-0.435=56\%$.

**✅ Answer.** $56\thinspace \%$

**🔍 Does it make sense?** More compression gives a better engine. ✓

**🩺 Where students slip.** Comparing with a Carnot engine between $T_A$ and $T_B$ only. The highest temperature is $T_C$.

</details>

---

<a id="a3"></a>
### A3 · Piston between two gases

![A3 Piston between two gases](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* An insulated cylinder is divided by an insulating, smooth piston. Both sides contain the same amount of monatomic gas at $p_0,V_0,T_0$. The left side is heated slowly until the right side has only $\dfrac{V_0}8$. Find both temperatures and the heat.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** The left gas is heated, pushes the piston and presses the right gas together. The right one gets warm only by this work.

**2. What do the words tell me?**

- "insulating piston" → right side adiabatic
- "smooth piston" → equal pressures at every moment
- "find the heat" → balance for both sides together

**3. What do I want, and what is my plan?**

- I want: $T_{left}$, $T_{right}$, $Q$.
- **My strategy:** Right side first (adiabat). Its pressure is the pressure on the left. Then the energy balance.

**4. Which idea, and why?** **First law for the whole cylinder:** no work to outside, so $Q=\Delta U_{total}$.

📖 **Not clear yet? Read:** [Lesson 12: Why it never runs backwards](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

**Step 1.** Right: $p=8^{5/3}p_0=32p_0$, $T=\dfrac{32}8T_0=4T_0$.

**Step 2.** Left: $V=2V_0-\dfrac{V_0}8=\dfrac{15}8V_0$, $T=32\cdot\dfrac{15}8T_0=60T_0$.

**Step 3.** $\Delta U=\tfrac32p_0V_0(60-1)+\tfrac32p_0V_0(4-1)$.

**Step 4.** $Q=\tfrac32(62)p_0V_0=93p_0V_0$.

**✅ Answer.** $60T_0$, $4T_0$; $Q=93p_0V_0$

**🔍 Does it make sense?** Total $pV$: $32\cdot2=64=60+4$. ✓

**🩺 Where students slip.** Leaving out the right side in the energy balance.

</details>

---

<a id="a4"></a>
### A4 · Statements about cycles

![A4 Statements about cycles](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* Which are true?<br>(A) In a cycle $\Delta U=0$.<br>(B) An engine can turn heat completely into work in a cycle if there is no friction.<br>(C) Work can be turned completely into heat.<br>(D) No engine between two temperatures is better than a Carnot engine.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Four general statements about cycles and the second law.

**2. What do the words tell me?**

- "in a cycle" → same state again
- "completely" → second law: which direction?

**3. What do I want, and what is my plan?**

- I want: True or false.
- **My strategy:** First law for (A). Second law for the others, and watch the direction.

**4. Which idea, and why?** **Work → heat is free, heat → work is not.**

📖 **Not clear yet? Read:** [Lesson 7: Round trips](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

**Step 1.** **(A) true.** Same state, same $U$.

**Step 2.** **(B) false.** Some heat must go to a colder body, also without friction.

**Step 3.** **(C) true.** Every brake does it.

**Step 4.** **(D) true.** Otherwise heat could flow from cold to hot by itself.

**✅ Answer.** (A), (C), (D)

**🔍 Does it make sense?** Rubbing your hands: work becomes heat completely. ✓

**🩺 Where students slip.** Reading the second law backwards in (C).

</details>

---

<a id="a5"></a>
### A5 · Matching: molar heat

![A5 Matching: molar heat](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Match the process of a monatomic gas with its molar heat capacity.

| Process | $C$ |
|---|---|
| (P) adiabatic | (1) $2R$ |
| (Q) constant pressure | (2) no finite value |
| (R) constant temperature | (3) $0$ |
| (S) $p$ proportional to $V$ | (4) $\frac52R$ |

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** Four processes, each needs a different heat for one degree.

**2. What do the words tell me?**

- $C=\dfrac Q{n\Delta T}$ → look at $Q$ and at $\Delta T$

**3. What do I want, and what is my plan?**

- I want: The fitting $C$.
- **My strategy:** Ask for each: is $Q=0$? Is $\Delta T=0$?

**4. Which idea, and why?** **Definition of $C$.**

📖 **Not clear yet? Read:** [Lesson 10: One formula for all ways](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

**Step 1.** P: $Q=0$, $C=0$ → 3.

**Step 2.** Q: $C_p=\dfrac52R$ → 4.

**Step 3.** R: $\Delta T=0$ but $Q\ne0$: no finite value → 2.

**Step 4.** S: $p=kV$, as in M5: $2R$ → 1.

**✅ Answer.** P→3, Q→4, R→2, S→1

**🔍 Does it make sense?** Each number is used once. ✓

**🩺 Where students slip.** Writing $C=0$ for the isothermal process.

</details>

---

<a id="a6"></a>
### A6 · Work from two bodies

![A6 Work from two bodies](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Two equal bodies (heat capacity $1000$ J/K each) have $400$ K and $100$ K. An ideal engine works between them until both have the same temperature. Find this temperature and the work.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** An engine runs between a hot and a cold body. Both change until nothing drives it any more.

**2. What do the words tell me?**

- "ideal engine" → total entropy stays constant
- "until both have the same temperature" → one unknown $T$

**3. What do I want, and what is my plan?**

- I want: $T$ and the work.
- **My strategy:** $\Delta S_{total}=0$ gives $T$. Energy balance gives $W$.

**4. Which idea, and why?** **Entropy** $C\ln\dfrac T{T_0}$ for each body.

📖 **Not clear yet? Read:** [Lesson 8: Engines: never everything](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

**Step 1.** $\ln\dfrac T{400}+\ln\dfrac T{100}=0$, so $T^2=40000$, $T=200$ K.

**Step 2.** Energy lost by both: $C(400+100-2\cdot200)=1000(100)=10^5$ J.

**Step 3.** This is the work.

**✅ Answer.** $200$ K; $10^5$ J

**🔍 Does it make sense?** $200$ K is below the mean $250$ K, because energy left as work. ✓

**🩺 Where students slip.** Taking the mean $250$ K. This happens without an engine, with $W=0$.

</details>

---

<a id="a7"></a>
### A7 · Engine in space

![A7 Engine in space](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A power plant in space works as a Carnot engine with a hot side at $T_1$. The waste heat can only be radiated by a black plate at $T_2$. For which $T_2$ is the plate smallest for a given power?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** In space waste heat can leave only as radiation. A cold plate radiates little and must be large. A hot one spoils the engine.

**2. What do the words tell me?**

- "Carnot engine" → $Q_2:W=T_2:(T_1-T_2)$
- "smallest plate" → minimum: differentiate

**3. What do I want, and what is my plan?**

- I want: $T_2$ in terms of $T_1$.
- **My strategy:** Write $A$ as a function of $T_2$. Make the denominator as large as possible.

**4. Which idea, and why?** **Two effects compete**, so the best value lies in between.

📖 **Not clear yet? Read:** [Lesson 8: Engines: never everything](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

**Step 1.** $\sigma AT_2^4=W\dfrac{T_2}{T_1-T_2}$.

**Step 2.** $A=\dfrac W{\sigma T_2^3(T_1-T_2)}$.

**Step 3.** $\dfrac d{dT_2}(T_1T_2^3-T_2^4)=3T_1T_2^2-4T_2^3=0$.

**Step 4.** $T_2=\dfrac34T_1$, $\eta=25\%$.

**✅ Answer.** $T_2=\dfrac34T_1$, efficiency $25\thinspace \%$

**🔍 Does it make sense?** $T_2\to0$ and $T_2\to T_1$ both need an infinite plate. ✓

**🩺 Where students slip.** Making $T_2$ as low as possible. Then the plate becomes huge.

</details>

---

<a id="a8"></a>
### A8 · Air gets colder with height

![A8 Air gets colder with height](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Dry air rises without heat exchange. Show that its temperature falls evenly and find how much per kilometre. ($M=0.029$ kg/mol, $C_p=\frac72R$, $g=9.8$ m/s²)

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Rising air comes to lower pressure, expands and cools itself.

**2. What do the words tell me?**

- "without heat exchange" → adiabat
- "falls evenly" → show that $\dfrac{dT}{dh}$ is constant

**3. What do I want, and what is my plan?**

- I want: $\dfrac{dT}{dh}$.
- **My strategy:** Pressure change with height, temperature change with pressure, combine.

**4. Which idea, and why?** **Hydrostatics + adiabat.** For one mole $C_p\thinspace dT=V\thinspace dp$ when $dQ=0$.

📖 **Not clear yet? Read:** [Lesson 5: No heat: the quick push](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

**Step 1.** $dp=-\rho g\thinspace dh$, and $V\rho=M$ for one mole.

**Step 2.** $C_p\thinspace dT=-Mg\thinspace dh$.

**Step 3.** $\dfrac{dT}{dh}=-\dfrac{0.029(9.8)}{29}=-9.8\times10^{-3}$ K/m: $9.8$ K per km.

**✅ Answer.** $9.8$ K per km

**🔍 Does it make sense?** Mountains are cold. Moist air cools less, about $6$ K per km. ✓

**🩺 Where students slip.** Thinking that the air cools because it is farther from the warm ground.

</details>

---

<a id="a9"></a>
### A9 · Suddenly doubled pressure

![A9 Suddenly doubled pressure](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A monatomic gas ($T_0$) is in an insulated cylinder with a light piston. The outer pressure suddenly jumps from $p_0$ to $2p_0$. Find volume and temperature at the end. Compare with a slow change.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** The outer pressure jumps. The piston is pressed in by a constant force, not slowly.

**2. What do the words tell me?**

- "suddenly" → work with the **outer** pressure $2p_0$
- "insulated" → $Q=0$

**3. What do I want, and what is my plan?**

- I want: $V$, $T$, and the slow value.
- **My strategy:** $\Delta U$ = work of the outer pressure. Only the end state must be in balance.

**4. Which idea, and why?** **First law** is always valid. $pV^\gamma$ is only for slow changes.

📖 **Not clear yet? Read:** [Lesson 12: Why it never runs backwards](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

**Step 1.** $\tfrac32(2p_0V-p_0V_0)=2p_0(V_0-V)$.

**Step 2.** $3V-1.5V_0=2V_0-2V$, $V=0.7V_0$.

**Step 3.** $T=\dfrac{2p_0(0.7V_0)}{p_0V_0}T_0=1.4T_0$.

**Step 4.** Slow: $T=2^{2/5}T_0=1.32T_0$.

**✅ Answer.** $V=0.7V_0$, $T=1.4T_0$; slowly $1.32T_0$

**🔍 Does it make sense?** The sudden push does more work, so it ends hotter. ✓

**🩺 Where students slip.** Using the adiabatic equation for a fast, irreversible change.

</details>

---

<a id="a10"></a>
### A10 · Two isotherms, two volumes

![A10 Two isotherms, two volumes](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A cycle for a monatomic gas consists of isotherms at $600$ K and $300$ K and two lines of constant volume (ratio $2$). Find the efficiency (a) as it is (b) if the heat given off at constant volume is stored and used again.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A cycle from two isotherms and two lines of constant volume. The heat given off on one line is exactly what the other one needs.

**2. What do the words tell me?**

- "isotherms" → $RT\ln2$
- "stored and used again" → this heat is not paid twice

**3. What do I want, and what is my plan?**

- I want: $\eta$ in both cases.
- **My strategy:** Work = difference of the isotherms. Heat in: with and without the constant-volume part.

**4. Which idea, and why?** **Efficiency** counts only heat from outside.

📖 **Not clear yet? Read:** [Lesson 7: Round trips](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

**Step 1.** $W=R(600-300)\ln2=208R$.

**Step 2.** Heat in: $600R\ln2+\tfrac32R(300)=416R+450R=866R$.

**Step 3.** (a) $\dfrac{208}{866}=24\%$.

**Step 4.** (b) $\dfrac{208}{416}=50\%$.

**✅ Answer.** (a) $24\thinspace \%$ (b) $50\thinspace \%$, like Carnot

**🔍 Does it make sense?** Carnot: $1-\dfrac{300}{600}=50\%$. ✓

**🩺 Where students slip.** Forgetting the heating at constant volume in (a).

</details>

---

<a id="a11"></a>
### A11 · Heating a house cleverly

![A11 Heating a house cleverly](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Fuel gives the heat $Q$ at $600$ K. The house has $300$ K, the outside $270$ K. An ideal engine works between fuel and house, and its work drives an ideal heat pump from outside into the house. How much heat does the house get?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

The engine also gives off waste heat. Where can it go, if the house has $300$ K?

📖 **Not clear yet? Read:** [Lesson 9: Refrigerators: heat uphill](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Engine between $600$ and $300$ K, waste heat into the house. Its work drives the pump between $270$ and $300$ K.

**Step 1.** Engine: $\eta=\tfrac12$: $W=\dfrac Q2$, waste heat $\dfrac Q2$ into the house.

**Step 2.** Pump: $\dfrac{Q_1}W=\dfrac{300}{30}=10$: $5Q$ into the house.

**Step 3.** Together $5.5Q$.

**✅ Answer.** $5.5Q$

**🔍 Does it make sense?** From outside come $4.5Q$: $Q+4.5Q=5.5Q$. First law fine. ✓

**🩺 Where students slip.** Thinking that more than $Q$ breaks the first law. The rest comes from the cold air outside.

</details>

---

<a id="a12"></a>
### A12 · Measuring gamma

![A12 Measuring gamma](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Gas in a large flask has a small excess pressure of $h_1=20$ cm (liquid column). The tap is opened for a moment (adiabatic) until the outer pressure is reached. After the gas has warmed up to the old temperature, the excess is $h_2=5.7$ cm. Find $\gamma$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Compare the first and the last state: same temperature. So you can get from one to the other along an **isotherm**.

📖 **Not clear yet? Read:** [Lesson 5: No heat: the quick push](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Same change of volume, once adiabatic ($h_1$), once isothermal ($h_1-h_2$). Their ratio is $\gamma$.

**Step 1.** Opening the tap: adiabatic, the excess falls by $h_1=20$ cm.

**Step 2.** First to last state: isothermal, change $h_1-h_2=14.3$ cm.

**Step 3.** $\gamma=\dfrac{20}{14.3}=1.4$.

**✅ Answer.** $\gamma=1.4$

**🔍 Does it make sense?** The value of a diatomic gas. ✓

**🩺 Where students slip.** Writing $\gamma=\dfrac{h_1}{h_2}$.

</details>

---

<a id="a13"></a>
### A13 · From heat capacity to process

![A13 From heat capacity to process](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* An ideal gas ($1$ mol) has the heat capacity $C=C_V+\dfrac aT$ in a process ($a$ constant). Find the relation between $V$ and $T$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Write $C\thinspace dT=C_V\thinspace dT+p\thinspace dV$. Which part is left for the work?

📖 **Not clear yet? Read:** [Lesson 10: One formula for all ways](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** $p\thinspace dV=\dfrac aT\thinspace dT$, replace $p$ by $\dfrac{RT}V$, separate, integrate.

**Step 1.** $\dfrac{RT}V\thinspace dV=\dfrac aT\thinspace dT$.

**Step 2.** $\dfrac{dV}V=\dfrac a{RT^2}\thinspace dT$.

**Step 3.** $\ln V=-\dfrac a{RT}+$ constant, so $Ve^{a/RT}=$ constant.

**✅ Answer.** $Ve^{a/RT}=$ constant

**🔍 Does it make sense?** $a=0$: $V$ constant and $C=C_V$. ✓

**🩺 Where students slip.** Treating $C$ as a constant.

</details>

---

<a id="a14"></a>
### A14 · Entropy grows

![A14 Entropy grows](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the change of entropy of the whole system (a) when $1$ mol of an ideal gas doubles its volume into a vacuum (b) when $1$ kg of water at $300$ K is mixed with $1$ kg at $400$ K (under pressure, $c=4200$ J/(kg K)).

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Entropy depends only on the start and the end. Replace the real change by a **slow** one between the same states.

📖 **Not clear yet? Read:** [Lesson 12: Why it never runs backwards](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** (a) slow isothermal expansion. (b) $mc\ln\dfrac{T_2}{T_1}$ for each part, then add.

**Step 1.** (a) $\Delta S=\dfrac QT=R\ln2=5.8$ J/K.

**Step 2.** (b) End: $350$ K. $4200\left(\ln\dfrac{350}{300}+\ln\dfrac{350}{400}\right)=4200(0.1542-0.1335)$.

**Step 3.** $=87$ J/K.

**✅ Answer.** (a) $5.8$ J/K (b) $87$ J/K

**🔍 Does it make sense?** Both positive: these things never run backwards by themselves. ✓

**🩺 Where students slip.** (a) $\dfrac QT=0$, because $Q=0$. This holds only for reversible changes.

</details>

---

<a id="a15"></a>
### A15 · Three steps

![A15 Three steps](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $1$ mol of a monatomic gas doubles its volume at constant pressure, is cooled at constant volume to the first temperature and is compressed isothermally to the start. Find the efficiency.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Find the sign of the heat in each of the three steps. Only positive ones belong in the denominator.

📖 **Not clear yet? Read:** [Lesson 7: Round trips](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Work: expansion minus compression. Heat in: only the first step.

**Step 1.** Step 1: $W=p_0V_0=RT_0$, $T$ doubles, $Q=\dfrac52RT_0$.

**Step 2.** Step 2: $W=0$, heat given off.

**Step 3.** Step 3: $W=-RT_0\ln2$, heat given off.

**Step 4.** $\eta=\dfrac{1-0.693}{2.5}=12.3\%$.

**✅ Answer.** $12.3\thinspace \%$

**🔍 Does it make sense?** Carnot between $T_0$ and $2T_0$: $50\%$. Much less is right. ✓

**🩺 Where students slip.** Forgetting that the isothermal compression costs work.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
