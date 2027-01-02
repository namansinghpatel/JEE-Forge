# Thermodynamics — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [The fire engine](https://namansinghpatel.github.io/JEE-Forge/play/thermodynamics.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The purse of a gas](#the-first-law)
2. [Work is an area](#work-is-an-area)
3. [Two heat capacities](#7-constant-pressure-or-constan)
4. [Too quick for heat](#2-where-does-the-adiabatic-equ)
5. [Round trips](#1-a-table-solves-every-cycle)
6. [Why every engine needs a cold side](#6-real-engines)
7. [The best engine of all](#3-why-can-no-engine-beat-carno)
8. [Why time has a direction](#5-entropy-and-order)
9. [Clouds, stars and the universe](#8-clouds-wind-and-mountains)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="the-first-law"></a>
## 🤿 1. The purse of a gas

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** heat is energy. Work is force times way.<br>
**The next question:** you heat a gas and its piston rises. Where does the heat go?

🎬 Heat goes in. The gas gets hotter **and** lifts the piston.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Heat goes in: part stays, part lifts the piston">

<img src="./assets/deep/depth1.webp" width="600" alt="1. The first law">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The **inner energy** $U$ is the running about of the molecules. For an ideal gas it depends only on the temperature.

**Step 2.** When the gas pushes the piston out, it pays with energy: **work** $W$.

**Step 3.** So heat is split: $Q=\Delta U+W$. That is the law of energy for a gas.

**Step 4.** Signs: $Q$ **into** the gas is plus. $W$ done **by** the gas is plus.

**Step 5.** $U$ is what is in the purse now. It does not matter how you got there. $Q$ and $W$ are only payments on the way.

**⭐ Result.** $$Q=\Delta U+W\qquad\Delta U=nC_V\Delta T\ \text{ on every way}$$

**📎 Also useful.**

- Once round (cycle): $\Delta U=0$, so $Q=W$.
- Insulated: $Q=0$. Closed fixed vessel: $W=0$.
- **Into empty space:** nothing to push, $W=0$, and insulated $Q=0$: $T$ stays.
- In chemistry $W$ often means work done **on** the gas: $\Delta U=Q+W$. The same physics.

</details>

> 🟡 **Key idea:** $U$ belongs to the state, $Q$ and $W$ belong to the way.

> 🟢 **Tip:** Write the three numbers in a row: $Q$, $\Delta U$, $W$. Two are always known.

> 🔴 **Careful:** Heat in does not have to mean hotter: a gas can spend more than it gets.



### ✋ Your turn

A gas takes $500$ J of heat and does $200$ J of work. How does its inner energy change? And if it is pressed with $200$ J instead?

<details><summary>💡 Hint</summary>

Sign of $W$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{+300}$ **J**. Pressed: $W=-200$, so $\mathbf{+700}$ **J**.

</details>

### 🎓 Exam level

From $a$ to $b$ a gas takes $80$ J on one way and does $30$ J of work. On another way it does only $10$ J. How much heat does it take there? Back from $b$ to $a$ $20$ J of work are done on it: what happens with the heat?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

First the thing that is the same on every way.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\Delta U_{ab}=80-30=50$ J.

**Step 2.** Second way: $Q=50+10=\mathbf{60}$ **J**.

**Step 3.** Back: $\Delta U=-50$, $W=-20$: $Q=\mathbf{-70}$ **J**, it gives heat away.

**🔍 Test.** Round trip on the first way: $80-70=10$ J of heat, $30-20=10$ J of work. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B8](./02-solved-numericals.md#b8) · [B13](./02-solved-numericals.md#b13) · [M1](./02-solved-numericals.md#m1) · [M12](./02-solved-numericals.md#m12) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P11](./03-practice.md#p11) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P28](./03-practice.md#p28) · [JM1](./06-iit-jee.md#jm1) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** How large is this work, if the pressure changes on the way?

---

<a id="work-is-an-area"></a>
## 🤿 2. Work is an area

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $W=$ force $\times$ way.<br>
**The next question:** the pressure falls while the gas expands. Which value do you take?

🎬 Same start, same end volume, three ways. The area below each way is its work.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Work is the area below the way">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Work in the p-V diagram">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The piston moves by $dx$: $dW=pA\ dx=p\ dV$.

**Step 2.** Add up: $W=\int p\ dV$, the **area** below the way in the $p$–$V$ diagram.

**Step 3.** Constant $p$: a rectangle, $p\Delta V=nR\Delta T$.

**Step 4.** Constant $T$: $p=\dfrac{nRT}V$, so $W=nRT\ln\dfrac{V_2}{V_1}$. Here $\Delta U=0$ and $Q=W$.

**Step 5.** Constant $V$: no area, no work. Straight line: mean pressure $\times\Delta V$.

**⭐ Result.** $$W=\int p\ dV\qquad W_p=p\Delta V\qquad W_T=nRT\ln\frac{V_2}{V_1}$$

**📎 Also useful.**

- Way $pV^x=$ const ($x\ne1$): $W=\frac{p_1V_1-p_2V_2}{x-1}$.
- To the right: plus. To the left: minus.
- Sudden change: the gas pushes against the **outer** pressure: $W=p_{out}\Delta V$.
- Boiling: $W=p(V_{steam}-V_{water})$, the rest of the latent heat breaks the bonds.

</details>

> 🟡 **Key idea:** Draw the way first. The area tells the work, its direction the sign.

> 🟢 **Tip:** $1$ litre $\cdot$ $1$ bar $=100$ J.

> 🔴 **Careful:** Litres into $\mathrm{m^3}$: $10^{-3}$. And kelvin in every gas law.



### ✋ Your turn

A gas expands at $10^5$ Pa from $2$ to $5$ litres. Work?

<details><summary>💡 Hint</summary>

Rectangle.

</details>

<details><summary>✅ Answer</summary>

$10^5\cdot3\cdot10^{-3}=\mathbf{300}$ **J**.

</details>

### 🎓 Exam level

One mole starts at $300$ K and doubles its volume: (a) at constant temperature, (b) at constant pressure. Compare work and heat (monatomic).

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Area and first law. In (b) the temperature doubles.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $W=RT\ln2=8.31\cdot300\cdot0.693=\mathbf{1.73}$ **kJ** $=Q$.

**(b)** $W=p\Delta V=RT=\mathbf{2.49}$ **kJ**. $\Delta U=\dfrac32R\cdot300=3.74$ kJ, so $Q=\mathbf{6.23}$ **kJ**.

**🔍 Test.** The line of constant $p$ lies above the curve of constant $T$: more area. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M3](./02-solved-numericals.md#m3) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [M10](./02-solved-numericals.md#m10) · [A9](./02-solved-numericals.md#a9) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P18](./03-practice.md#p18) · [P24](./03-practice.md#p24) · [P26](./03-practice.md#p26) · [P37](./03-practice.md#p37) · [JM2](./06-iit-jee.md#jm2) · [JM7](./06-iit-jee.md#jm7) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** In (b) the same gas needed much more heat. So how much heat is "one degree warmer"?

---

<a id="7-constant-pressure-or-constan"></a>
## 🤿 3. Two heat capacities

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $Q=\Delta U+W$.<br>
**The next question:** why does a gas have **two** specific heats, and a stone only one?

🎬 The same warming. With the free piston it needs more heat, because it also lifts.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Same warming, with and without a free piston">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Cp and Cv">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Closed vessel:** no work. All the heat makes it warmer: $Q=nC_V\Delta T=\Delta U$.

**Step 2.** **Free piston** (constant $p$): the gas also does the work $p\Delta V=nR\Delta T$.

**Step 3.** So $nC_p\Delta T=nC_V\Delta T+nR\Delta T$, and $C_p=C_V+R$.

**Step 4.** Monatomic: $C_V=\dfrac32R$. Diatomic: $\dfrac52R$ (chapter Kinetic Theory tells why).

**Step 5.** $\gamma=\dfrac{C_p}{C_V}$: $\dfrac53$ and $\dfrac75$. Stones and water hardly expand: $C_p\approx C_V$.

**⭐ Result.** $$C_p-C_V=R\qquad\gamma=\frac{C_p}{C_V}\qquad C_V=\frac R{\gamma-1}$$

**📎 Also useful.**

At constant pressure the heat is split in a fixed way:

| | $\frac{\Delta U}Q=\frac1\gamma$ | $\frac WQ=1-\frac1\gamma$ |
|---|---|---|
| monatomic | $60\ \%$ | $40\ \%$ |
| diatomic | $71\ \%$ | $29\ \%$ |

- Per kilogram: $c_p-c_V=\frac RM$. Do not forget $M$.
- Any way $pV^x=$ const: $C=C_V+\frac R{1-x}$.
- Mixture: take the mean of $C_V$ and of $C_p$ (by moles), then divide. Never the mean of $\gamma$.

</details>

> 🟡 **Key idea:** $\Delta U=nC_V\Delta T$ holds on **every** way, also at constant pressure.

> 🟢 **Tip:** Unknown gas: measure $Q$ and $W$ at constant pressure. $\frac WQ=\frac R{C_p}$ gives $\gamma$.

> 🔴 **Careful:** $C_V$ has the name "constant volume", but it is the capacity of the inner energy.



### ✋ Your turn

A monatomic gas gets $500$ J at constant pressure. How much becomes work?

<details><summary>💡 Hint</summary>

$40\ \%$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{200}$ **J**, and $300$ J stay inside.

</details>

### 🎓 Exam level

One mole of helium and one mole of nitrogen are mixed. Find $\gamma$ of the mixture. Compare it with the mean of both $\gamma$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Mean of $C_V$ first.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $C_V=\dfrac{1.5R+2.5R}2=2R$.

**Step 2.** $C_p=3R$, so $\gamma=\mathbf{1.5}$.

**Step 3.** Mean of the gammas: $\dfrac{1.67+1.40}2=1.53$. Close, but wrong.

**🔍 Test.** Between $1.40$ and $1.67$. Right.

</details>

🎯 **More of this kind:** [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P15](./03-practice.md#p15) · [P22](./03-practice.md#p22) · [P41](./03-practice.md#p41) · [M14](./02-solved-numericals.md#m14) · [A5](./02-solved-numericals.md#a5) · [A12](./02-solved-numericals.md#a12) · [A13](./02-solved-numericals.md#a13) · [JM6](./06-iit-jee.md#jm6) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** A bicycle pump gets hot, although nobody heats it. What happens when heat has no time to flow?

---

<a id="2-where-does-the-adiabatic-equ"></a>
## 🤿 4. Too quick for heat

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $Q=\Delta U+W$.<br>
**The next question:** you press a gas quickly. Which temperature does it reach?

🎬 Left slowly, the heat leaks out. Right quickly, it stays inside and the gas gets hot.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Pressed slowly or quickly">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Isothermal and adiabatic">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** No heat: $0=\Delta U+W$. Your work goes completely into $U$: it gets hotter.

**Step 2.** A small step: $nC_VdT=-p\ dV=-\dfrac{nRT}VdV$.

**Step 3.** Divide by $T$, with $\dfrac R{C_V}=\gamma-1$: $\dfrac{dT}T=-(\gamma-1)\dfrac{dV}V$.

**Step 4.** Add up: $TV^{\gamma-1}=$ const. With $T\propto pV$: $pV^\gamma=$ const.

**Step 5.** Steeper than an isotherm by the factor $\gamma$: volume **and** temperature push the pressure down.

**⭐ Result.** $$pV^\gamma=\text{const}\qquad TV^{\gamma-1}=\text{const}\qquad W=\frac{p_1V_1-p_2V_2}{\gamma-1}$$

**📎 Also useful.**

- Used here: ideal gas, and the pressure of the gas equals the outer pressure all the time (**reversible**).
- In a diesel engine the compression is too fast for heat, but slow compared with the molecules. So the equation is a good model.
- Bulk modulus: isothermal $p$, adiabatic $\gamma p$. That is the one for sound.

</details>

> 🟡 **Key idea:** Isothermal: $T$ stays, heat flows. Adiabatic: no heat, $T$ changes. Two opposite things.

> 🟢 **Tip:** Monatomic and volume $\frac18$: $T$ grows $8^{2/3}=4$ times. Examiners love this.

> 🔴 **Careful:** Sudden expansion against a small outer pressure, or into empty space: **do not** use $pV^\gamma$. Use the first law.



### ✋ Your turn

A monatomic gas is pressed quickly to $\frac18$ of its volume. By which factors do $T$ and $p$ grow?

<details><summary>💡 Hint</summary>

$8^{2/3}$ and $8^{5/3}$.

</details>

<details><summary>✅ Answer</summary>

$T$: $\mathbf4$. $p$: $\mathbf{32}$.

</details>

### 🎓 Exam level

In a diesel engine air of $300$ K is pressed to $\dfrac1{16}$ of its volume ($\gamma=1.4$). Which temperature does it reach? Why does it need no spark plug? ($16^{0.4}=3.03$)

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$TV^{\gamma-1}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $T=300\cdot16^{0.4}=\mathbf{909}$ **K**.

**Step 2.** That is $636\ ^\circ$C. Diesel catches fire at about $250\ ^\circ$C: it burns as soon as it is sprayed in.

**🔍 Test.** Pressure: $16^{1.4}=48$ times. More than $16$, because it is also hotter. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B15](./02-solved-numericals.md#b15) · [M2](./02-solved-numericals.md#m2) · [M13](./02-solved-numericals.md#m13) · [A3](./02-solved-numericals.md#a3) · [A7](./02-solved-numericals.md#a7) · [P6](./03-practice.md#p6) · [P21](./03-practice.md#p21) · [P25](./03-practice.md#p25) · [P30](./03-practice.md#p30) · [JM5](./06-iit-jee.md#jm5) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Now join such ways to a ring. If you come back to the start, something stays as profit.

---

<a id="1-a-table-solves-every-cycle"></a>
## 🤿 5. Round trips

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** area $=$ work. $U$ depends only on the state.<br>
**The next question:** what do you gain when a gas comes back to its start?

🎬 Up and right the gas takes heat, down and left it gives some back. The area is the gain.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: A cycle: the work is the area inside">

<img src="./assets/deep/depth5.webp" width="600" alt="5. A cycle">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** To the right the gas does work, to the left work is done on it. What is left is the area **inside** the ring.

**Step 2.** Clockwise in $p$–$V$: plus, an engine. Anticlockwise: a refrigerator.

**Step 3.** After one round $\Delta U=0$: $W=Q_{in}-Q_{out}$.

**Step 4.** Make a **table**: for every part $\Delta U$, $W$, $Q$. The column of $\Delta U$ must add up to zero.

**Step 5.** Shortcut: $\Delta U=\dfrac{C_V}R\Delta(pV)$. You never need $T$ or $n$.

**⭐ Result.** $$W=\text{area inside}\quad\eta=\frac W{Q_{\text{in}}}\quad\Delta U=\frac{C_V}R\Delta(pV)$$

**📎 Also useful.**

**Other diagrams:** always translate into $p$–$V$.

| | $p$–$V$ | $V$–$T$ | $p$–$T$ |
|---|---|---|---|
| constant $p$ | horizontal | line through $0$ | horizontal |
| constant $V$ | vertical | horizontal | line through $0$ |
| constant $T$ | hyperbola | vertical | vertical |

- $V$–$T$: a steeper line through $0$ means **lower** pressure. $p$–$T$: steeper means **smaller** volume.
- Hottest point of a falling straight line: in the middle between both axis points.

</details>

> 🟡 **Key idea:** One table, three columns. It solves **every** cycle.

> 🟢 **Tip:** Calculate in units of $p_0V_0$. Then the numbers stay small.

> 🔴 **Careful:** Clockwise in $V$–$T$ or $p$–$T$ does **not** have to mean positive work. Redraw it in $p$–$V$.



### ✋ Your turn

A cycle is a rectangle from $p_0$ to $3p_0$ and from $V_0$ to $2V_0$. Work per round?

<details><summary>💡 Hint</summary>

Area.

</details>

<details><summary>✅ Answer</summary>

$2p_0\cdot V_0=\mathbf{2p_0V_0}$.

</details>

### 🎓 Exam level

Monatomic gas: $1(p_0,V_0)\to2(2p_0,V_0)\to3(2p_0,2V_0)\to4(p_0,2V_0)\to1$. Find the efficiency.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Table in $p_0V_0$. $\Delta U=1.5\cdot\Delta(pV)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

| Part | $\Delta U$ | $W$ | $Q$ |
|---|---|---|---|
| $1\to2$ | $1.5$ | $0$ | $+1.5$ |
| $2\to3$ | $3$ | $2$ | $+5$ |
| $3\to4$ | $-3$ | $0$ | $-3$ |
| $4\to1$ | $-1.5$ | $-1$ | $-2.5$ |
| sum | $0$ | $1$ | $1$ |

$\eta=\dfrac1{1.5+5}=\mathbf{15\ \%}$.

**🔍 Test.** The sum of $\Delta U$ is zero, and $W=Q$. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M4](./02-solved-numericals.md#m4) · [A1](./02-solved-numericals.md#a1) · [A4](./02-solved-numericals.md#a4) · [A10](./02-solved-numericals.md#a10) · [A15](./02-solved-numericals.md#a15) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [P36](./03-practice.md#p36) · [JM8](./06-iit-jee.md#jm8) · [JM9](./06-iit-jee.md#jm9) · [JA6](./06-iit-jee.md#ja6) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** $85\ \%$ of the heat was thrown away! Can an engine be built that wastes nothing?

---

<a id="6-real-engines"></a>
## 🤿 6. Why every engine needs a cold side

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $W=Q_1-Q_2$ for a cycle.<br>
**The next question:** why do we throw heat away at all? Just leave out $Q_2$!

🎬 Thick stream in, thin stream out below. The difference is work.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: An engine lives on the flow from hot to cold">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Engine and refrigerator">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** An engine must come back to its start. So the gas must be pressed together again.

**Step 2.** Pressing a **hot** gas costs as much work as you gained. So it must be cooled first: heat goes to a cold side.

**Step 3.** Nature says it even more strictly: no engine turns **all** heat of one source into work (Kelvin–Planck). That is the **second law**.

**Step 4.** Efficiency: $\eta=\dfrac W{Q_1}=1-\dfrac{Q_2}{Q_1}$.

**Step 5.** Turned round: put work in and carry heat from cold to hot, a **refrigerator**. By itself heat never goes that way (Clausius).

**⭐ Result.** $$\eta=1-\frac{Q_2}{Q_1}\qquad\text{refrigerator: }\beta=\frac{Q_2}W\qquad Q_1=Q_2+W$$

**📎 Also useful.**

| Engine | Efficiency |
|---|---|
| petrol | about $25$ to $35\ \%$ |
| diesel | about $35$ to $45\ \%$ |
| coal power plant | about $35$ to $45\ \%$ |
| gas and steam plant together | about $60\ \%$ |

- **Petrol engine** (ideal): $\eta=1-r^{1-\gamma}$ with the ratio of volumes $r$. Larger $r$ is better, but then the fuel explodes too early.
- **Two plants together:** the waste heat of the gas turbine is still hot enough for steam.
- **Heat pump** for a house: $\frac{Q_1}W=1+\beta$.

</details>

> 🟡 **Key idea:** First law: you cannot win. Second law: you cannot even break even.

> 🟢 **Tip:** Waste heat is not useless: it can warm houses.

> 🔴 **Careful:** $\eta$ uses the heat **taken in**, not the sum of all $Q$. And $\beta$ may be larger than $1$.



### ✋ Your turn

An engine takes $1000$ J and gives $300$ J of work per round. Efficiency? Waste heat?

<details><summary>💡 Hint</summary>

$Q_2=Q_1-W$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{30\ \%}$, $\mathbf{700}$ **J**.

</details>

### 🎓 Exam level

A refrigerator takes $200$ J out of the food with $50$ J of work. Find $\beta$ and the heat given to the kitchen. You leave its door open: does the kitchen get colder?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Balance of the whole kitchen.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\beta=\dfrac{200}{50}=\mathbf4$.

**Step 2.** $Q_1=200+50=\mathbf{250}$ **J**.

**Step 3.** Open door: $200$ J are taken from the kitchen and $250$ J given back. It gets **warmer**, by the electric energy.

**🔍 Test.** Only energy from the socket comes into the room. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B11](./02-solved-numericals.md#b11) · [M9](./02-solved-numericals.md#m9) · [M11](./02-solved-numericals.md#m11) · [A2](./02-solved-numericals.md#a2) · [P10](./03-practice.md#p10) · [P12](./03-practice.md#p12) · [P20](./03-practice.md#p20) · [P27](./03-practice.md#p27) · [JM4](./06-iit-jee.md#jm4) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** Then what is the best that is possible? A young French engineer found the answer in 1824, without knowing the first law.

---

<a id="3-why-can-no-engine-beat-carno"></a>
## 🤿 7. The best engine of all

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** isotherms and adiabats.<br>
**The next question:** which engine wastes as little as possible?

🎬 Two isotherms, two adiabats. The red part takes heat, the blue part gives heat.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: The Carnot cycle">

<img src="./assets/deep/depth7.webp" width="600" alt="7. The Carnot cycle">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Heat must never fall from hot to cold without work. So take it in **at** $T_1$ and give it away **at** $T_2$: two isotherms.

**Step 2.** Between them change the temperature without heat: two adiabats.

**Step 3.** Isotherms: $\dfrac{Q_2}{Q_1}=\dfrac{T_2\ln(V_3/V_4)}{T_1\ln(V_2/V_1)}$. The adiabats make both ratios of volumes equal: $\dfrac{Q_2}{Q_1}=\dfrac{T_2}{T_1}$.

**Step 4.** So $\eta=1-\dfrac{T_2}{T_1}$, for **every** gas.

**Step 5.** Could another engine X be better? Let it drive a Carnot engine backwards. Together they would carry heat from cold to hot, and nothing else. That is forbidden. So X cannot exist.

**⭐ Result.** $$\eta_{max}=1-\frac{T_2}{T_1}\qquad\beta_{max}=\frac{T_2}{T_1-T_2}$$

**📎 Also useful.**

- All reversible engines between $T_1$ and $T_2$ are equally good.
- The same number of kelvin helps **more** at the cold side.
- Two Carnot engines in a row with the same $\eta$: middle temperature $\sqrt{T_1T_2}$. With the same work: $\frac{T_1+T_2}2$.

</details>

> 🟡 **Key idea:** The best efficiency asks only for two temperatures. In kelvin!

> 🟢 **Tip:** Is a claim possible? Compare it with $1-\frac{T_2}{T_1}$. More than that is a lie.

> 🔴 **Careful:** $\frac{Q_2}{Q_1}=\frac{T_2}{T_1}$ only for Carnot (reversible) engines. Others: use the heats.



### ✋ Your turn

An engine works between $600$ K and $300$ K. Its best efficiency? The seller promises $60\ \%$.

<details><summary>💡 Hint</summary>

$1-\frac{T_2}{T_1}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{50\ \%}$. Do not buy it.

</details>

### 🎓 Exam level

Two Carnot engines work in a row between $900$ K and $400$ K and have the same efficiency. Find the temperature between them and the efficiency of both together.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Same $\eta$: same ratio of temperatures.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\dfrac T{900}=\dfrac{400}T$: $T=\sqrt{360000}=\mathbf{600}$ **K**.

**Step 2.** Each: $1-\dfrac23=33\ \%$.

**Step 3.** Together: $1-\dfrac49=\mathbf{56\ \%}$.

**🔍 Test.** $\frac13$, and then $\frac13$ of the remaining $\frac23$: $\frac13+\frac29=\frac59$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B12](./02-solved-numericals.md#b12) · [M8](./02-solved-numericals.md#m8) · [A6](./02-solved-numericals.md#a6) · [A11](./02-solved-numericals.md#a11) · [P9](./03-practice.md#p9) · [P19](./03-practice.md#p19) · [P29](./03-practice.md#p29) · [P39](./03-practice.md#p39) · [P42](./03-practice.md#p42) · [P43](./03-practice.md#p43) · [JM3](./06-iit-jee.md#jm3) · [JM10](./06-iit-jee.md#jm10) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** There is something strange: $\frac{Q_1}{T_1}=\frac{Q_2}{T_2}$. What is this $\frac QT$ that goes through the engine unchanged?

---

<a id="5-entropy-and-order"></a>
## 🤿 8. Why time has a direction

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** in a Carnot engine $\frac QT$ is the same at the hot and the cold side.<br>
**The next question:** why does tea never get hot by itself? The energy would allow it.

🎬 The molecules started on the left. Wait for them to go back: you will wait for ever.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: They never all go back">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Entropy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Call $\Delta S=\dfrac QT$ the **entropy** (reversible way). In a Carnot engine the hot side loses as much as the cold side gets.

**Step 2.** If heat just falls from hot to cold: $-\dfrac Q{T_1}+\dfrac Q{T_2}\gt0$. The sum **grows**.

**Step 3.** Always: the entropy of everything together never falls. That is the second law again.

**Step 4.** Why? One molecule is on the left with the chance $\dfrac12$, $N$ molecules with $\left(\dfrac12\right)^N$. For $100$: $10^{-30}$.

**Step 5.** **Boltzmann:** $S=k\ln\Omega$, where $\Omega$ counts the ways to arrange the molecules. Nature goes where most ways are.

**⭐ Result.** $$\Delta S=\int\frac{dQ_{rev}}T\qquad\Delta S_{\text{all}}\ge0\qquad S=k\ln\Omega$$

**📎 Also useful.**

- Double volume: $\Omega$ grows $2^N$ times, $\Delta S=k\ln2^N=nR\ln2$. The same as from $\frac QT$ on the isotherm.
- Warming: $\Delta S=mc\ln\frac{T_2}{T_1}$. Melting: $\frac{mL}T$.
- Entropy in one place can fall (refrigerator, growing plant). Somewhere else it then grows by more.

</details>

> 🟡 **Key idea:** Entropy is a property of the **state**. For a wild way choose a calm one between the same states and add $\frac QT$.

> 🟢 **Tip:** Lost work $=T_0\Delta S_{all}$, with the temperature $T_0$ of the cold side.

> 🔴 **Careful:** $Q=0$ does not always mean $\Delta S=0$: into empty space it grows.



### ✋ Your turn

$1$ kg ice melts at $0\ ^\circ$C. By how much does its entropy grow? ($L_f=336$ kJ/kg)

<details><summary>💡 Hint</summary>

$T$ stays constant.

</details>

<details><summary>✅ Answer</summary>

$\frac{336000}{273}=\mathbf{1230}$ **J/K**.

</details>

### 🎓 Exam level

$300$ J of heat simply flow from a body of $600$ K to one of $300$ K. By how much does the entropy grow? How much work could an engine have gained from it?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two fractions. Then Carnot.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $-\dfrac{300}{600}+\dfrac{300}{300}=\mathbf{+0.5}$ **J/K**.

**Step 2.** Carnot: $50\ \%$ of $300$ J $=\mathbf{150}$ **J**.

**🔍 Test.** Lost work $=T_0\Delta S=300\cdot0.5=150$ J. The same. Right.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15) · [A14](./02-solved-numericals.md#a14) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35) · [P38](./03-practice.md#p38) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** With these laws you can read the sky: clouds, mountains, stars and the whole universe.

---

<a id="8-clouds-wind-and-mountains"></a>
## 🤿 9. Clouds, stars and the universe

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** expanding without heat makes cold.<br>
**The next question:** why is it colder on a mountain, although it is nearer to the Sun?

🎬 Moist air climbs, loses its rain and comes down dry and hot.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Air over a mountain: cool up, hot down">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Air over a mountain">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Rising air comes to lower pressure and expands. Nobody heats it: it cools by $9.8$ K per km.

**Step 2.** When it is cold enough, water condenses: a cloud with a flat bottom.

**Step 3.** Condensing sets heat free, so moist air cools more slowly, about $6$ K per km.

**Step 4.** Behind the mountain the dry air sinks and warms by the full $9.8$ K per km: a hot, dry wind.

**Step 5.** **Stars** do it the other way round: gravity gives $E=-K$ (Gravitation, depth 6). They lose energy by shining, shrink, and get **hotter** inside.

**⭐ Result.** dry air: $\dfrac g{c_p}=9.8$ K per km $\qquad$ radiation in space: $T\propto\dfrac1{\text{size}}$

**📎 Also useful.**

- **Open a bottle of soda:** sudden expansion, cold, a small cloud at the neck.
- **Stable stars** need $\gamma\gt\frac43$. In very massive old stars it falls to this value: the core falls in on itself, a supernova.
- **The cooling universe:** its radiation expands like a gas with $\gamma=\frac43$. When it was $1000$ times smaller it had about $2700$ to $3000$ K. Then it became transparent.
- **Space probes** far from the Sun use the heat of plutonium. Only about $6\ \%$ becomes electricity, but without moving parts, for decades.

</details>

> 🟡 **Key idea:** No heat, larger volume: colder. This one sentence makes the weather.

> 🔵 **Note:** A star has a **negative** heat capacity. Without that no cloud could ever become a star.

> 🔴 **Careful:** The air is not colder up there because it is "farther from the warm ground" only, but because rising air does work.



### ✋ Your turn

Dry air of $25\ ^\circ$C climbs $2$ km. Its temperature?

<details><summary>💡 Hint</summary>

$9.8$ K per km.

</details>

<details><summary>✅ Answer</summary>

$25-19.6=\mathbf{5.4\ ^\circ}$**C**.

</details>

### 🎓 Exam level

Moist air of $20\ ^\circ$C climbs over a $3$ km high mountain. After $1$ km a cloud forms, from there on it rains. With which temperature does the air come down on the other side?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Up: one part dry, two parts moist. Down: dry.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $20-9.8=10.2\ ^\circ$C.

**Step 2.** $2$ km with $6$ K each: $-1.8\ ^\circ$C at the top.

**Step 3.** Down $3\cdot9.8=29.4$: $\mathbf{27.6\ ^\circ}$**C**.

**🔍 Test.** $7.6$ K more: that is the heat of the condensed water, which stayed in the air while the rain stayed behind. Right.

</details>

🎯 **More of this kind:** [A8](./02-solved-numericals.md#a8) · [P23](./03-practice.md#p23) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Energy is split | 1, 2, 3, 4 | Heat becomes inner energy and work, and work is an area. |
| Round trips | 5, 6, 7 | Something must go to the cold side, and temperatures set the limit. |
| The direction of time | 8, 9 | Entropy grows: in a cup of tea, in clouds and in stars. |

### 🏁 The last dive

One mole of helium at $300$ K goes through a cycle: $A\to B$ at constant temperature to twice the volume, $B\to C$ at constant volume, and $C\to A$ without heat. Find the temperature in $C$, all heats, the work per round and the efficiency. Compare with the best possible efficiency between the hottest and the coldest temperature. ($2^{-2/3}=0.63$)

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. $C$ lies on the adiabat through $A$ (depth 4).
2. Table with three parts (depths 2, 3, 5).
3. Carnot between $T_A$ and $T_C$ (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Point $C$ (depth 4).** $T_C=300\cdot2^{-2/3}=\mathbf{189}$ **K**.

**Table (depths 2, 3, 5), in joule:**

| Part | $\Delta U$ | $W$ | $Q$ |
|---|---|---|---|
| $A\to B$ | $0$ | $1728$ | $+1728$ |
| $B\to C$ | $-1384$ | $0$ | $-1384$ |
| $C\to A$ | $+1384$ | $-1384$ | $0$ |
| sum | $0$ | $344$ | $344$ |

**Efficiency.** $\dfrac{344}{1728}=\mathbf{20\ \%}$.

**Carnot (depth 7).** $1-\dfrac{189}{300}=\mathbf{37\ \%}$.

**🔍 Does it make sense?** Less than Carnot, because heat leaves between $300$ and $189$ K, not only at the coldest temperature. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The fire engine](https://namansinghpatel.github.io/JEE-Forge/play/thermodynamics.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Signs.** Work by the gas is plus, heat into the gas is plus.
- **Zero.** Sum of $\Delta U$ over a cycle must be zero.
- **Limits.** $\eta$ must be smaller than $1-\frac{T_2}{T_1}$.
- **Steepness.** Adiabat steeper than isotherm. Expanding without heat: colder.
- **Kelvin.** In every gas law and in Carnot.

</details>

> 🟢 **Tip:** For every step ask two questions: does $V$ change (work)? Does $T$ change ($\Delta U$)? The heat follows from both.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Sign:** work **by** the gas is positive.
> - [ ] **$\Delta U=nC_V\Delta T$** on **every** way.
> - [ ] **Kelvin** in all formulas.
> - [ ] **$\eta=W$** over the heat **taken in**, not over the total heat.
> - [ ] **Falling straight line:** hidden turning point of the heat.
> - [ ] **Carnot formula** only for Carnot engines.
> - [ ] **Isothermal** is not $Q=0$.
> - [ ] **Sudden change:** do not use $pV^\gamma$.
> - [ ] **Clockwise** counts in $p$–$V$ only.
> - [ ] **Refrigerator:** $Q_1=Q_2+W$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
