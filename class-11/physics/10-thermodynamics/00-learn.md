# Thermodynamics — Learn It Step by Step

> **Start here if the chapter is new for you.** From "why does a bicycle pump get hot?" to engines, refrigerators and why time runs forwards.
> You need only: $pV=nRT$, energy, area under a graph, and $\ln$. $R=8.31$ J/(mol K). $W$ is the work done **by** the gas.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [The energy account of a gas](#l1) 🎬
2. [Work is an area](#l2) 🎬
3. [Heating with a fixed or a free lid](#l3) 🎬
4. [Constant temperature: slowly, in a water bath](#l4)
5. [No heat: the quick push](#l5) 🎬
6. [The four curves in one picture](#l6) 🎬
7. [Round trips](#l7) 🎬
8. [Engines: never everything](#l8) 🎬
9. [Refrigerators: heat uphill](#l9)
10. [One formula for all ways](#l10) 🎬
11. [The hidden turning point](#l11) 🎬
12. [Why it never runs backwards](#l12) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. The energy account of a gas

![1. The energy account of a gas](./assets/learn/l1.webp)

🎬 **Moving picture.** Heat comes in, work goes out. What is left stays inside, and the gas gets hotter.

![Moving picture: account](./assets/anim/account.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A gas is like a bank account. Heat is a deposit. Work done by the gas is a withdrawal. What remains is on the account. That is the whole first law.


**🤔 Think**

1. The **internal energy** $U$ is the energy of all molecules together. For an ideal gas it depends only on the **temperature**.
2. Heat $Q$ put in: $U$ grows. The gas pushes a piston outwards and does work $W$: $U$ falls.
3. So $\Delta U=Q-W$: nothing gets lost.
4. $U$ belongs to the **state**. It does not matter how you got there. $Q$ and $W$ belong to the **way**.
5. One mole warmed by one degree: $\Delta U=C_V$. ($\frac32R$ for single atoms, $\frac52R$ for air.)

**⭐ Result**

$$\boxed{\Delta U=Q-W\qquad\Delta U=nC_V\Delta T\ \text{(always, for an ideal gas)}}$$

**🔍 Test it**

$Q=100$ J in, $W=40$ J out: $\Delta U=60$ J: hotter. Correct.

**⚠️ A common wrong idea**

"$\Delta U=nC_V\Delta T$ holds only at constant volume." The $V$ in $C_V$ is only its name. $U$ depends on $T$ alone, so it holds for **every** way.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can a gas get colder although you heat it?

*Answer:* Yes. If it does more work than it receives heat, $\Delta U$ is negative.

**Step 1 (easy).** A gas gets $500$ J of heat and is compressed with $200$ J of work. Find $\Delta U$.

*Answer:* Compressed: work **on** the gas: $W=-200$. $\Delta U=500+200=\mathbf{700}$ **J**.

**Step 2 (medium).** From A to B by way 1: $Q=80$, $W=30$ J. By way 2: $W=10$ J. How much heat on way 2? And back from B to A with $W=-20$ J?

*Answer:* $\Delta U=50$ J on every way. Way 2: $\mathbf{60}$ **J**.

Back: $\Delta U=-50$: $Q=-50-20=\mathbf{-70}$ **J**: heat leaves.

**Step 3 (hard).** $2$ mol of helium ($C_V=\frac32R$) cool by $50$ K while they receive $200$ J of heat. Find the work.

*Answer:* $\Delta U=2\cdot12.5\cdot(-50)=-1247$ J. $W=Q-\Delta U=200+1247=\mathbf{1447}$ **J**.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--first-law) · [B2](./02-solved-numericals.md#b2--signs) · [P1](./03-practice.md#p1--signs-again) · [P13](./03-practice.md#p13--isothermal) · [P16](./03-practice.md#p16--other-way)

---

<a id="l2"></a>
## 2. Work is an area

![2. Work is an area](./assets/learn/l2.webp)

🎬 **Moving picture.** The gas pushes the piston. In the diagram the area under the curve grows: that is the work.

![Moving picture: area](./assets/anim/area.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Air pushes a piston outwards. Force times way is work. In a diagram of pressure over volume you can **see** this work, as an area.


**🤔 Think**

1. Force on the piston: $pA$. It moves by $dx$: work $pA\thinspace dx=p\thinspace dV$.
2. Add up: $W=\int p\thinspace dV$: the area under the curve in the $pV$ diagram.
3. To the right (larger): $W$ positive. To the left: negative.
4. Straight up or down: no change of volume, **no work**.
5. Another way between the same points has another area: so $W$ depends on the way.

**⭐ Result**

$$\boxed{W=\int p\thinspace dV=\text{area}\qquad p\text{ constant: }W=p\Delta V}$$

**🔍 Test it**

$1\ \mathrm{Pa}\cdot1\ \mathrm{m^3}=1\ \mathrm{N\thinspace m}=1$ J. Correct.

**⚠️ A common wrong idea**

"High pressure means much work." Without movement no work, however high the pressure is.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A gas goes from A to B, once first up then right, once first right then up. On which way does it do more work?

*Answer:* First up, then right: it moves at the **higher** pressure. The area is larger.

**Step 1 (easy).** A gas grows from $2$ to $5$ litres at $10^5$ Pa. Find the work.

*Answer:* $10^5\cdot3\cdot10^{-3}=\mathbf{300}$ **J**.

**Step 2 (medium).** Pressure and volume change along a straight line from ($1$ l; $4\cdot10^5$ Pa) to ($3$ l; $2\cdot10^5$ Pa). Find the work.

*Answer:* Trapezium: mean pressure $3\cdot10^5$ times $2\cdot10^{-3}$: $\mathbf{600}$ **J**.

**Step 3 (hard).** Find $\Delta U$ on this line for a gas with $C_V=\frac32R$, and the heat.

*Answer:* $nR\Delta T=\Delta(pV)=600-400=200$ J. $\Delta U=\frac32\cdot200=\mathbf{300}$ **J**.

$Q=300+600=\mathbf{900}$ **J**. You never needed $n$ or $T$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--constant-pressure) · [B8](./02-solved-numericals.md#b8--work-from-inside) · [B14](./02-solved-numericals.md#b14--rectangle) · [M1](./02-solved-numericals.md#m1--two-ways) · [P14](./03-practice.md#p14--slanted-line) · [P31](./03-practice.md#p31--ellipse)

---

<a id="l3"></a>
## 3. Heating with a fixed or a free lid

![3. Heating with a fixed or a free lid](./assets/learn/l3.webp)

🎬 **Moving picture.** The same heat goes into two vessels. Left the lid is fixed. Right it can rise: there a part of the heat becomes work.

![Moving picture: lids](./assets/anim/lids.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Heat a closed bottle, and heat the same air under a piston that may rise. The same heat does not give the same temperature. In the second case the gas has to **pay for the lifting**.


**🤔 Think**

1. **Fixed volume:** $W=0$. All heat goes into $U$: $Q=nC_V\Delta T$.
2. **Fixed pressure:** the gas also does work $p\Delta V=nR\Delta T$. So $Q=nC_V\Delta T+nR\Delta T$.
3. So $C_p=C_V+R$: one mole needs $8.31$ J more per degree.
4. Of the heat at constant pressure the part $\frac{C_V}{C_p}=\frac1\gamma$ goes into $U$, the part $\frac R{C_p}$ into work.

**⭐ Result**

$$\boxed{Q_V=nC_V\Delta T\qquad Q_p=nC_p\Delta T\qquad C_p-C_V=R\qquad\gamma=\frac{C_p}{C_V}}$$

Single atoms: $\gamma=\frac53$. Air: $\gamma=\frac75$.

**🔍 Test it**

Air: $C_V=\frac52R$, $C_p=\frac72R$: shares $\frac57$ inside and $\frac27$ work. Sum $1$. Correct.

**⚠️ A common wrong idea**

"$Q=nC_p\Delta T$ and $\Delta U=nC_p\Delta T$." $\Delta U$ always has $C_V$, also at constant pressure.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why do solids have practically only one specific heat?

*Answer:* They hardly expand. So there is hardly any work.

**Step 1 (easy).** $2$ mol of air are warmed by $10$ K at constant volume. Find $Q$. And at constant pressure?

*Answer:* $2\cdot20.8\cdot10=\mathbf{416}$ **J**. $2\cdot29.1\cdot10=\mathbf{582}$ **J**.

**Step 2 (medium).** Air expands at constant pressure and does $200$ J of work. How much heat was needed?

*Answer:* Work is $\frac27$ of the heat: $\mathbf{700}$ **J**.

**Step 3 (hard).** A gas needs $30$ J to warm by $1$ K at constant pressure, $20$ J at constant volume. How many moles are there, and which kind of gas is it?

*Answer:* Difference $nR=10$: $n=\mathbf{1.2}$ **mol**.

$\gamma=1.5$: neither $\frac53$ nor $\frac75$: a **mixture** (equal moles of a gas of single atoms and one of straight molecules: $C_V=2R$, $C_p=3R$).

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--heating-in-a-closed-vessel) · [B6](./02-solved-numericals.md#b6--heating-with-a-free-piston) · [M3](./02-solved-numericals.md#m3--which-way-gives-most-work) · [M12](./02-solved-numericals.md#m12--where-does-the-heat-go) · [P3](./03-practice.md#p3--closed-bottle) · [P4](./03-practice.md#p4--twice-the-volume) · [P7](./03-practice.md#p7--gamma) · [P17](./03-practice.md#p17--700-joules)

---

<a id="l4"></a>
## 4. Constant temperature: slowly, in a water bath

![4. Constant temperature: slowly, in a water bath](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Press the air in a syringe very slowly. It does not get warm. All the energy that you put in walks out through the wall as heat. The gas passes it on like a messenger.


**🤔 Think**

1. $T$ constant, so $\Delta U=0$. Then $Q=W$: heat in = work out, exactly.
2. $pV=$ constant: twice the volume, half the pressure: a hyperbola.
3. The work is its area: $\int\frac{nRT}V\thinspace dV=nRT\ln\frac{V_2}{V_1}$.
4. So only the **ratio** counts: from $1$ to $2$ litres gives as much work as from $10$ to $20$.

**⭐ Result**

$$\boxed{Q=W=nRT\ln\frac{V_2}{V_1}=nRT\ln\frac{p_1}{p_2}}$$

**🔍 Test it**

$1$ mol, $300$ K, volume doubled: $2493\cdot0.693=1728$ J. If the pressure had stayed at its beginning: $pV=2493$ J. A little less is right. Correct.

**⚠️ A common wrong idea**

"No change of temperature, so no heat." Heat **does** flow. It leaves again as work at once.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why must an isothermal change be slow?

*Answer:* The heat needs time to pass through the wall. If you press quickly, the gas gets warm.

**Step 1 (easy).** $1$ mol at $300$ K is slowly pressed to half its volume. Find $Q$, $W$, $\Delta U$.

*Answer:* $W=-\mathbf{1728}$ **J**, $Q=-\mathbf{1728}$ **J**, $\Delta U=\mathbf0$.

**Step 2 (medium).** A gas ($pV=1000$ J) expands isothermally to four times its volume. Find the heat.

*Answer:* $1000\ln4=\mathbf{1386}$ **J**. (You need only $pV$, because $nRT=pV$.)

**Step 3 (hard).** A bubble of $1\ \mathrm{cm^3}$ rises slowly from $30$ m depth to the surface, always at the temperature of the water ($p_0=10^5$ Pa). How much heat does it take up?

*Answer:* Below: $4\cdot10^5$ Pa. $pV=0.4$ J. $Q=0.4\ln4=\mathbf{0.55}$ **J**.

It does work on the water, and the water gives it back as heat.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--constant-temperature) · [P5](./03-practice.md#p5--pressing-slowly) · [P23](./03-practice.md#p23--rising-bubble)

---

<a id="l5"></a>
## 5. No heat: the quick push

![5. No heat: the quick push](./assets/learn/l5.webp)

🎬 **Moving picture.** The wall comes towards the molecules. Each one is hit back faster, like a ball by a bat. The gas gets hot without any heat.

![Moving picture: quick](./assets/anim/quick.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Pump up a bicycle tyre quickly: the pump gets hot. You have not heated it. A diesel engine even lights its fuel only by pressing the air.


**🤔 Think**

1. Quick or well wrapped: $Q=0$. Then $\Delta U=-W$.
2. Press: $W$ negative, $U$ rises: hot. Expand: the gas pays the work from its **own** energy: cold.
3. For a small step: $nC_V\thinspace dT=-p\thinspace dV$. With $pV=nRT$ this gives $\frac{dT}T=-(\gamma-1)\frac{dV}V$.
4. Add up: $TV^{\gamma-1}=$ constant. With $T\propto pV$: $pV^\gamma=$ constant.
5. Work: $W=-\Delta U=nC_V(T_1-T_2)$.

**⭐ Result**

$$\boxed{pV^\gamma=\text{const.}\qquad TV^{\gamma-1}=\text{const.}\qquad W=\frac{p_1V_1-p_2V_2}{\gamma-1}}$$

**🔍 Test it**

Air to $\frac1{16}$ (diesel): $T=300\cdot16^{0.4}=909$ K. Hot enough to light the oil. Correct.

**⚠️ A common wrong idea**

"Adiabatic means constant temperature." It means **no heat**. The temperature changes strongly.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is it colder on a mountain than below, although warm air rises?

*Answer:* Rising air comes into lower pressure and expands. It does work and gets no heat. So it cools, about $1$ K per $100$ m (dry air).

**Step 1 (easy).** Helium ($\gamma=\frac53$) expands without heat to $8$ times its volume. How does $T$ change?

*Answer:* $8^{-2/3}=\mathbf{\frac14}$.

**Step 2 (medium).** $2$ mol of air cool adiabatically from $400$ to $350$ K. Find the work.

*Answer:* $nC_V\cdot50=2\cdot20.8\cdot50=\mathbf{2078}$ **J**.

**Step 3 (hard).** A gas is at $p$, $V$, $\gamma=1.5$. It is pressed **suddenly** to $\frac V4$, and then it waits at this volume until it has the old temperature. Find the greatest and the final pressure.

*Answer:* Sudden: $4^{1.5}=\mathbf8p$ (temperature $4^{0.5}=2$ times).

Waiting at constant volume: pressure falls with $T$ to a half: $\mathbf4p$. As $pV=$ constant demands.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--adiabatic-expansion) · [M2](./02-solved-numericals.md#m2--strong-compression) · [M13](./02-solved-numericals.md#m13--burst-tyre) · [P6](./03-practice.md#p6--fast-pump) · [P11](./03-practice.md#p11--warmer-or-colder) · [P18](./03-practice.md#p18--falling-pressure) · [P30](./03-practice.md#p30--diesel-engine) · [P44](./03-practice.md#p44--mountain-air) · [P45](./03-practice.md#p45--cooling-universe) · [A8](./02-solved-numericals.md#a8--air-gets-colder-with-height) · [A12](./02-solved-numericals.md#a12--measuring-gamma)

---

<a id="l6"></a>
## 6. The four curves in one picture

![6. The four curves in one picture](./assets/learn/l6.webp)

🎬 **Moving picture.** Four ways from the same start to twice the volume. Compare the areas: the higher the curve, the more work.

![Moving picture: curves](./assets/anim/curves.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

From one point four roads lead to twice the volume. On which is the most work done? Do not calculate. Draw, and look at the heights.


**🤔 Think**

1. **Constant pressure:** stays high. Greatest work, gets hotter.
2. **Isothermal:** falls like $\frac1V$.
3. **Adiabatic:** falls **steeper**: the gas also gets colder, so its pressure falls for two reasons.
4. **Constant volume:** vertical: no work at all.
5. Slopes at one point: isothermal $-\frac pV$, adiabatic $-\gamma\frac pV$: $\gamma$ times steeper.

**⭐ Result**

$$\boxed{W_{p=const}\gt W_{T=const}\gt W_{adiab}\quad\text{(expansion)}\qquad\text{slope: }\gamma\text{ times steeper}}$$

**🔍 Test it**

Doubling, $1$ mol, $300$ K, air: $2493$, $1728$ and $nC_VT(1-2^{-0.4})=1509$ J. The order is right. Correct.

**⚠️ A common wrong idea**

"The adiabatic one always does least, so also when compressing." When you **compress**, the adiabat runs above the isotherm: it needs **more** work.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two adiabats belong to helium and air and start at the same point. Which one is steeper?

*Answer:* Helium: $\gamma=1.67$ is larger than $1.4$.

**Step 1 (easy).** On an adiabat of air the pressure is $2\cdot10^5$ Pa at $1$ litre. Find the slope there, compared with the isotherm.

*Answer:* Isotherm: $-2\cdot10^8$ $\mathrm{Pa/m^3}$. Adiabat: $1.4$ times: $\mathbf{-2.8\cdot10^8}$ $\mathbf{Pa/m^3}$.

**Step 2 (medium).** A gas expands to twice its volume, first isothermally, then (from the old start) adiabatically with $\gamma=1.5$. Compare the final pressures.

*Answer:* $\frac p2$ against $\frac p{2^{1.5}}=0.354p$: ratio $\mathbf{\sqrt2}$.

**Step 3 (hard).** A gas expands isothermally from $V$ to $2V$ and is then pressed adiabatically back to $V$ ($\gamma=1.5$, start $p$). Is it hotter or colder than at first, what is its pressure, and is the total work positive?

*Answer:* At $2V$: $\frac p2$, old temperature. Back: $\frac p2\cdot2^{1.5}=\mathbf{1.41p}$, temperature $1.41$ times: **hotter**.

The way back lies above the way out: total work of the gas **negative**.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--steeper) · [M7](./02-solved-numericals.md#m7--two-steps) · [P21](./03-practice.md#p21--isotherm-and-adiabat) · [P25](./03-practice.md#p25--slope-of-an-adiabat) · [P40](./03-practice.md#p40--out-and-back)

---

<a id="l7"></a>
## 7. Round trips

![7. Round trips](./assets/learn/l7.webp)

🎬 **Moving picture.** The gas goes round a rectangle. On the upper way it gives more work than it needs on the way back. The area inside is the gain.

![Moving picture: cycle](./assets/anim/cycle.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

An engine must run for years. So its gas must always return to the beginning and start again. After one round everything is as before. But some heat has become work.


**🤔 Think**

1. After one round the state is the same: $\Delta U=0$.
2. So total heat = total work: $Q_{net}=W_{net}$.
3. Work to the right minus work to the left = the **enclosed area**.
4. Clockwise: positive: an **engine**. Anticlockwise: negative: a **refrigerator**.
5. For each side ask: in which part does heat come **in**? Only this counts as cost.

**⭐ Result**

$$\boxed{\Delta U=0\qquad W=Q_{in}-Q_{out}=\text{enclosed area}}$$

**🔍 Test it**

Rectangle from $V$ to $2V$ and $p$ to $2p$: $W=pV$. In: left side $\frac32pV$, upper side $\frac52\cdot2pV=5pV$ (single atoms). Sum $6.5pV$. Efficiency $\frac1{6.5}=15\thinspace\%$. Small, but possible. Correct.

**⚠️ A common wrong idea**

"$\Delta U=0$, so no temperature change on the way." Only after the **full** round. In between it changes a lot.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can a round trip consist only of an isotherm and an adiabat?

*Answer:* No. They start at one point and differ in slope, so they never meet again. You need a third curve.

**Step 1 (easy).** In a cycle $800$ J of heat come in and $600$ J go out. Find the work and the efficiency.

*Answer:* $\mathbf{200}$ **J**. $\frac{200}{800}=\mathbf{25\thinspace\%}$.

**Step 2 (medium).** Triangle A($1$ l; $10^5$), B($3$ l; $3\cdot10^5$), C($3$ l; $10^5$ Pa), run A–B–C–A. Work per round?

*Answer:* $\frac12\cdot2\cdot10^{-3}\cdot2\cdot10^5=\mathbf{200}$ **J**. Direction: B is upper right, then down, then back to the left: clockwise: **positive**.

**Step 3 (hard).** In the same triangle: how much heat comes in ($C_V=\frac32R$)? Find the efficiency.

*Answer:* A→B: $\Delta(pV)=900-100=800$: $\Delta U=1200$ J. $W=2\cdot10^5\cdot2\cdot10^{-3}=400$ J. $Q=1600$ J in.

B→C cools (out), C→A cools (out). Efficiency $\frac{200}{1600}=\mathbf{12.5\thinspace\%}$.

</details>

🎯 **More of this kind:** [M4](./02-solved-numericals.md#m4--triangle) · [P15](./03-practice.md#p15--heat-in-heat-out) · [P32](./03-practice.md#p32--square-cycle) · [A4](./02-solved-numericals.md#a4--statements-about-cycles) · [A10](./02-solved-numericals.md#a10--two-isotherms-two-volumes) · [A15](./02-solved-numericals.md#a15--three-steps)

---

<a id="l8"></a>
## 8. Engines: never everything

![8. Engines: never everything](./assets/learn/l8.webp)

🎬 **Moving picture.** Heat streams from hot to cold. The engine takes out a part as work. The rest must go to the cold side.

![Moving picture: engine](./assets/anim/engine.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A car gives most of its fuel energy to the air, through the radiator and the exhaust. Bad engineers? No. Even the best possible engine has to throw heat away. That is a law of nature.


**🤔 Think**

1. $Q_1$ from the hot side, $Q_2$ to the cold side. $W=Q_1-Q_2$.
2. Efficiency: what you want over what you pay: $\eta=\frac W{Q_1}=1-\frac{Q_2}{Q_1}$.
3. Why not $Q_2=0$? The gas must be brought back to the start. For this it must be pressed, and pressing it cold costs less than hot. So it needs a cold side.
4. **Carnot:** the best engine works without any loss, between two fixed temperatures. For it $\frac{Q_2}{Q_1}=\frac{T_2}{T_1}$.
5. No engine between $T_1$ and $T_2$ can be better, whatever gas it uses.

**⭐ Result**

$$\boxed{\eta=1-\frac{Q_2}{Q_1}\le1-\frac{T_2}{T_1}\qquad(T\text{ in kelvin})}$$

**🔍 Test it**

$T_1=T_2$: $\eta=0$. Heat of the sea alone drives no ship. Correct.

**⚠️ A common wrong idea**

Using °C. Between $127$ °C and $27$ °C: not $1-\frac{27}{127}$, but $1-\frac{300}{400}=25\thinspace\%$.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What improves an engine more: $10$ K hotter above, or $10$ K colder below?

*Answer:* Colder below. In $\frac{T_2}{T_1}$ the same step matters more for the **smaller** number.

**Step 1 (easy).** An engine takes $2000$ J and gives off $1500$ J. Find $\eta$. Could it work between $400$ and $320$ K?

*Answer:* $\mathbf{25\thinspace\%}$. Best possible: $1-\frac{320}{400}=20\thinspace\%$: **no**.

**Step 2 (medium).** A Carnot engine has $40\thinspace\%$ with the cold side at $300$ K. How hot must the hot side be for $50\thinspace\%$?

*Answer:* Before: $\frac{300}{0.6}=500$ K. After: $\frac{300}{0.5}=600$ K: $\mathbf{100}$ **K more**.

**Step 3 (hard).** Two Carnot engines in a row between $900$ K and $400$ K. The second takes the waste heat of the first. Which temperature lies between them for (a) equal efficiency, (b) equal work?

*Answer:* (a) $\frac T{900}=\frac{400}T$: $T=\sqrt{360\thinspace000}=\mathbf{600}$ **K**.

(b) $Q\propto T$, so $900-T=T-400$: $\mathbf{650}$ **K**.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--engine) · [B10](./02-solved-numericals.md#b10--best-possible-engine) · [M8](./02-solved-numericals.md#m8--colder-sink) · [M9](./02-solved-numericals.md#m9--engines-in-a-row) · [P8](./03-practice.md#p8--quarter) · [P9](./03-practice.md#p9--greatest-efficiency) · [P12](./03-practice.md#p12--hundred-per-cent) · [P19](./03-practice.md#p19--better-engine) · [P29](./03-practice.md#p29--power-from-the-sea) · [P39](./03-practice.md#p39--three-engines) · [P42](./03-practice.md#p42--work-from-sunlight) · [A2](./02-solved-numericals.md#a2--petrol-engine) · [A6](./02-solved-numericals.md#a6--work-from-two-bodies) · [A7](./02-solved-numericals.md#a7--engine-in-space)

---

<a id="l9"></a>
## 9. Refrigerators: heat uphill

![9. Refrigerators: heat uphill](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A refrigerator takes heat out of the cold and brings it into the warm kitchen. Heat never goes uphill by itself. So the motor must work, and behind the refrigerator it is warm.


**🤔 Think**

1. It is an engine running **backwards**: $Q_2$ taken from the cold, $W$ put in, $Q_1=Q_2+W$ given to the warm side.
2. What you want is $Q_2$, what you pay is $W$: $\beta=\frac{Q_2}W$. It can be larger than $1$!
3. The best possible: $\frac{Q_1}{Q_2}=\frac{T_1}{T_2}$: $\beta=\frac{T_2}{T_1-T_2}$.
4. A **heat pump** is the same machine, but you want the warm side: $\frac{Q_1}W=\beta+1$.

**⭐ Result**

$$\boxed{\beta=\frac{Q_2}W\le\frac{T_2}{T_1-T_2}\qquad\text{heat pump: }\frac{Q_1}W=\beta+1}$$

**🔍 Test it**

From an engine with $\eta$, run backwards: $\beta=\frac{Q_2}W=\frac{1-\eta}\eta$. For $\eta=\frac1{10}$: $9$. Correct.

**⚠️ A common wrong idea**

"With the refrigerator door open I can cool the kitchen." Behind it comes out $Q_2+W$: more than it takes. The kitchen gets **warmer**.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a heat pump heat a house with less electricity than an electric heater?

*Answer:* A heater gives $1$ J for $1$ J. The pump only **moves** heat from outside: for $1$ J of work it delivers several joules.

**Step 1 (easy).** A refrigerator takes $300$ J from inside with $100$ J of work. Find $\beta$ and the heat given to the room.

*Answer:* $\mathbf3$. $\mathbf{400}$ **J**.

**Step 2 (medium).** Best possible refrigerator between $27$ °C and −$3$ °C. Which least work takes $900$ J out?

*Answer:* $\beta=\frac{270}{30}=9$: $\mathbf{100}$ **J**.

**Step 3 (hard).** Heat leaks into a freezer in proportion to $T_1-T_2$. Outside $300$ K. How many times more power does the best machine need for $240$ K than for $270$ K inside?

*Answer:* $P=\frac{Q_2}\beta\propto\Delta T\cdot\frac{\Delta T}{T_2}$.

$\frac{60^2/240}{30^2/270}=\frac{15}{3.33}=\mathbf{4.5}$. The square makes very cold freezers expensive.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--refrigerator) · [B12](./02-solved-numericals.md#b12--best-possible-refrigerator) · [M11](./02-solved-numericals.md#m11--making-ice) · [P10](./03-practice.md#p10--refrigerator-and-pump) · [P20](./03-practice.md#p20--engine-turned-round) · [P27](./03-practice.md#p27--cooling-power) · [P28](./03-practice.md#p28--open-the-door) · [P43](./03-practice.md#p43--colder-freezer) · [A11](./02-solved-numericals.md#a11--heating-a-house-cleverly)

---

<a id="l10"></a>
## 10. One formula for all ways

![10. One formula for all ways](./assets/learn/l10.webp)

🎬 **Moving picture.** The number n turns. The curve swings from flat over the isotherm and the adiabat towards vertical.

![Moving picture: poly](./assets/anim/poly.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Constant pressure, isothermal, adiabatic, constant volume: four laws? Write $pV^n=$ constant and turn the number $n$ like a knob. All four appear, and everything in between.


**🤔 Think**

1. $n=0$: $p$ constant. $n=1$: isothermal. $n=\gamma$: adiabatic. $n\to\infty$: $V$ constant.
2. Work: $\int p\thinspace dV=\frac{p_1V_1-p_2V_2}{n-1}=\frac{R\Delta T}{1-n}$ (per mole).
3. Heat: $Q=C_V\Delta T+\frac{R\Delta T}{1-n}$. So per degree: $C=C_V+\frac R{1-n}$.
4. Between $n=1$ and $n=\gamma$ this $C$ is **negative**: you heat it, and it gets colder!
5. Other forms: rewrite with $T\propto pV$. Example $V\propto T^2$: $V\propto p^2V^2$: $pV^{1/2}=$ constant: $n=\frac12$.

**⭐ Result**

$$\boxed{pV^n=\text{const.}:\qquad C=C_V+\frac R{1-n}\qquad W=\frac{nR\Delta T}{1-n}}$$

(In $W$ the $n$ above means moles, the $n$ below the exponent.)

**🔍 Test it**

$n=0$: $C_V+R=C_p$. $n=\gamma$: $C_V-\frac R{\gamma-1}=0$: no heat. Correct.

**⚠️ A common wrong idea**

"A gas has two specific heats." It has infinitely many: one for each way. $C_p$ and $C_V$ are only the two famous ones.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How can a gas become colder while it receives heat?

*Answer:* It expands and does more work than the heat it gets. The rest comes from its own energy. ($1\lt n\lt\gamma$)

**Step 1 (easy).** $p\propto V$ (a straight line through the origin). Find the molar heat for $C_V=\frac32R$.

*Answer:* $pV^{-1}=$ const.: $n=-1$: $\frac32R+\frac R2=\mathbf{2R}$.

**Step 2 (medium).** $pV^2=$ constant. The volume doubles. Does it get hotter or colder? Find $C$ ($C_V=\frac32R$).

*Answer:* $T\propto pV\propto\frac1V$: **colder**, half. $C=\frac32R-R=\mathbf{\frac R2}$: positive, so heat **leaves**.

**Step 3 (hard).** For a gas with $C_V=\frac52R$ one measures on some way $C=\frac12R$. Find $n$, and how the volume changes with $T$.

*Answer:* $\frac R{1-n}=-2R$: $n=\mathbf{\frac32}$.

$TV^{n-1}=$ const.: $V\propto\mathbf{T^{-2}}$. (Hotter, and smaller.)

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5--line-through-the-origin) · [M6](./02-solved-numericals.md#m6--pv-squared) · [M14](./02-solved-numericals.md#m14--volume-like-t-squared) · [P22](./03-practice.md#p22--three-quarters) · [P24](./03-practice.md#p24--pv-cubed) · [P26](./03-practice.md#p26--work-with-p--kv) · [P37](./03-practice.md#p37--t-like-v-squared) · [P41](./03-practice.md#p41--mixture) · [A5](./02-solved-numericals.md#a5--matching-molar-heat) · [A13](./02-solved-numericals.md#a13--from-heat-capacity-to-process)

---

<a id="l11"></a>
## 11. The hidden turning point

![11. The hidden turning point](./assets/learn/l11.webp)

🎬 **Moving picture.** A point runs down a straight line. First it gets hotter, then colder. Heat comes in even longer, until the point where an adiabat touches.

![Moving picture: turning](./assets/anim/turning.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A gas moves along a falling straight line in the $pV$ diagram. At the beginning it gets hotter, at the end colder. Where does it change? And where does the heat turn from "in" to "out"? These are **two** different points.


**🤔 Think**

Line $p=a-bV$, single atoms ($C_V=\frac32R$), one mole.

1. **Temperature:** $RT=pV=aV-bV^2$: a parabola. Greatest at $V=\frac a{2b}$.
2. **Heat for a small step:** $dQ=C_VdT+p\thinspace dV=\frac32(a-2bV)dV+(a-bV)dV=\left(\frac52a-4bV\right)dV$.
3. Zero at $V=\frac{5a}{8b}$: **later** than the hottest point.
4. In between: it receives heat and gets colder.
5. In general: isotherm touches at the first point, adiabat at the second.

**⭐ Result**

$$\boxed{T\text{ greatest: }V=\frac a{2b}\qquad Q\text{ turns: }V=\frac{\gamma}{\gamma+1}\cdot\frac ab}$$

**🔍 Test it**

$\gamma=\frac53$: $\frac{5/3}{8/3}=\frac58$. Correct.

**⚠️ A common wrong idea**

In a cycle taking "heat in on this side" from the difference of its ends. If the turning point lies **inside**, split the side there.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does heat still flow in after the hottest point?

*Answer:* The gas still expands and does work. Its own energy falls only slowly there and does not pay for all of the work.

**Step 1 (easy).** $p=4-V$ (units $10^5$ Pa and litres). Where is the gas hottest, and what is $pV$ there?

*Answer:* $V=\mathbf2$ l, $p=2$: $pV=4\cdot100$ J $=\mathbf{400}$ **J**.

**Step 2 (medium).** On the same line from $V=1$ to $V=3$: compare the end temperatures, find the work and the net heat.

*Answer:* $pV=3$ and $3$: **equal**. $\Delta U=0$: $Q=W=\frac{3+1}2\cdot2\cdot100=\mathbf{400}$ **J**.

**Step 3 (hard).** On this way ($C_V=\frac32R$): how much heat goes in, and how much goes out?

*Answer:* Turning point $V=\frac58\cdot4=2.5$. $\int_1^{2.5}(10-4V)dV=10\cdot1.5-2(6.25-1)=4.5$: in $\mathbf{450}$ **J**.

From $2.5$ to $3$: $5-2(9-6.25)=-0.5$: out $\mathbf{50}$ **J**. Net $400$. Correct.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--cycle-with-a-hidden-turn) · [P33](./03-practice.md#p33--hottest-point)

---

<a id="l12"></a>
## 12. Why it never runs backwards

![12. Why it never runs backwards](./assets/learn/l12.webp)

🎬 **Moving picture.** The wall is removed. The molecules spread over both halves. Nothing forbids that all return, but you would wait for ever.

![Moving picture: mix](./assets/anim/mix.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A cup breaks. You never see the pieces jump together again. Energy would allow it! Still it does not happen. There is a law that tells the **direction** of time.


**🤔 Think**

1. Two halves, gas only on the left. Open: each molecule has two places. For $100$ molecules there are $2^{100}$ possibilities, and only **one** of them is "all left".
2. So nature goes from rare to frequent arrangements: from order to disorder. The measure is the **entropy** $S$.
3. Heat brings disorder, more so in a cold body: $\Delta S=\frac QT$.
4. Heat $Q$ from hot to cold: $-\frac Q{T_1}+\frac Q{T_2}\gt0$. The other way would be negative: it never happens by itself.
5. For a gas: $\Delta S=nC_V\ln\frac{T_2}{T_1}+nR\ln\frac{V_2}{V_1}$. It depends only on the states.

**⭐ Result**

$$\boxed{\Delta S=\int\frac{dQ_{rev}}T\qquad\Delta S_{total}\ge0}$$

$=0$ only for perfectly slow, frictionless changes.

**🔍 Test it**

Carnot: $\frac{Q_1}{T_1}=\frac{Q_2}{T_2}$: total $0$: the best possible. Correct.

**⚠️ A common wrong idea**

"Free expansion: $Q=0$, so $\Delta S=0$." The formula wants the heat of a **slow** way between the same states. Isothermal: $nR\ln2$.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A refrigerator makes ordered ice from water. Does it break the law?

*Answer:* No. The entropy inside falls, but the heat given to the kitchen raises it there by more. The **total** counts.

**Step 1 (easy).** A gas rushes into an empty, equally large vessel (insulated). Find $Q$, $W$, $\Delta T$ (ideal gas).

*Answer:* $Q=0$, nobody is pushed: $W=0$. So $\Delta U=0$: $\Delta T=\mathbf0$. (And $\Delta S=nR\ln2$.)

**Step 2 (medium).** $1000$ J go from a body of $500$ K to one of $250$ K. Find the total change of entropy. How much work was wasted, if $250$ K is the coldest available?

*Answer:* $-2+4=\mathbf{+2}$ **J/K**. Carnot would have given $1000\cdot\frac12=\mathbf{500}$ **J** ($=250\cdot2$).

**Step 3 (hard).** Two equal bodies (heat capacity $C$) at $T_1$ and $T_2$. Which final temperature do they reach (a) by touching, (b) with the best possible engine between them? How much work does it give?

*Answer:* (a) $\frac{T_1+T_2}2$. (b) Total entropy $0$: $C\ln\frac T{T_1}+C\ln\frac T{T_2}=0$: $T=\mathbf{\sqrt{T_1T_2}}$.

$W=C\left(T_1+T_2-2\sqrt{T_1T_2}\right)=\mathbf{C\left(\sqrt{T_1}-\sqrt{T_2}\right)^2}$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--into-empty-space) · [M10](./02-solved-numericals.md#m10--boiling-one-gram) · [M15](./02-solved-numericals.md#m15--entropy-of-melting) · [P2](./03-practice.md#p2--nothing-to-push) · [P34](./03-practice.md#p34--one-body-and-the-air) · [P38](./03-practice.md#p38--lost-chance) · [A3](./02-solved-numericals.md#a3--piston-between-two-gases) · [A9](./02-solved-numericals.md#a9--suddenly-doubled-pressure) · [A14](./02-solved-numericals.md#a14--entropy-grows)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
