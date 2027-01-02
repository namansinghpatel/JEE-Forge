# Current Electricity — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [The silent submarine](https://namansinghpatel.github.io/JEE-Forge/play/current.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [What flows, what falls](#2-water-and-electricity)
2. [Inside the wire](#3-where-does-ohm-s-law-come-fr)
3. [Untangle the net](#1-a-plan-for-every-circuit)
4. [Same height, no current](#4-symmetry-in-networks)
5. [The real cell](#5-greatest-power)
6. [One unknown height](#kirchhoff-and-meters)
7. [The first moments](#6-rc-circuits-without-solving)
8. [Heat, and who pays for it](#7-power-for-a-village)
9. [Currents in the sky](#9-currents-in-the-sky)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="2-water-and-electricity"></a>
## 🤿 1. What flows, what falls

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** charge moves from high to low potential.<br>
**The next question:** what keeps it moving for hours?

🎬 The cell lifts the charges, the lamp lets them fall. The number of balls is the same everywhere.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The cell lifts, the lamp lets down">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Current and voltage">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A **cell** lifts charge again and again, by its chemistry, like a pump.

**Step 2.** **Current:** how much charge passes per second, $I=\dfrac{dq}{dt}$, in ampere.

**Step 3.** The wire is always full. So everywhere in one branch the same current flows.

**Step 4.** What gets less is the **height**: in the lamp each coulomb loses $V$ joule.

**Step 5.** $I$ coulombs per second, each loses $V$ joule: $P=VI$.

**⭐ Result.** $$I=\frac{dq}{dt}\qquad P=VI\qquad W=VIt$$

**📎 Also useful.**

| Water in pipes | Electric circuit |
|---|---|
| height | potential |
| pump | cell |
| amount per second | current |
| narrow pipe | large resistance |
| water is not used up | charge is not used up |

- **Limits of the picture:** a cut pipe lets water run out, a cut wire stops everything.
- Current density $J=\frac IA$, with direction. Current itself is a number, it adds without arrows.
- $1$ kWh $=3.6\cdot10^6$ J.
- The arrow of the current goes from plus to minus. In metals the electrons run the other way.

</details>

> 🟡 **Key idea:** Current is the same along a branch. Potential falls.

> 🟢 **Tip:** If $I$ changes with time, the charge is the **area** under the curve: $q=\int I\ dt$.

> 🔴 **Careful:** "The first lamp uses up some of the current." Wrong. Behind the lamp the same current flows.



### ✋ Your turn

A phone battery says $5000$ mAh. How many coulombs are that?

<details><summary>💡 Hint</summary>

$5$ A for one hour.

</details>

<details><summary>✅ Answer</summary>

$5\cdot3600=\mathbf{18\thinspace000}$ **C**.

</details>

### 🎓 Exam level

The current in $2\ \Omega$ grows like $I=4+2t$ (in A and s). Find charge and heat from $0$ to $3$ s. May you use the average current for the heat?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Heat: $\int I^2R\ dt$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Charge.** $12+9=\mathbf{21}$ **C**, average $7$ A.

**Heat.** $2\displaystyle\int_0^3(4+2t)^2dt=2\cdot\dfrac{10^3-4^3}6=\mathbf{312}$ **J**.

**With the average:** $7^2\cdot2\cdot3=294$ J. Too small!

**🔍 Test.** Strong moments count with the square. So the true heat is always larger. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B7](./02-solved-numericals.md#b7) · [B15](./02-solved-numericals.md#b15) · [M11](./02-solved-numericals.md#m11) · [A15](./02-solved-numericals.md#a15) · [P1](./03-practice.md#p1) · [P6](./03-practice.md#p6) · [P33](./03-practice.md#p33) · [P38](./03-practice.md#p38) · [P43](./03-practice.md#p43)

⬇️ **Why go deeper?** How fast do the electrons run in the wire? The answer surprises everybody.

---

<a id="3-where-does-ohm-s-law-come-fr"></a>
## 🤿 2. Inside the wire

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $I$ and $V$.<br>
**The next question:** why is $I$ proportional to $V$ in a metal?

🎬 The electron flies in zigzag and hits again and again. Only slowly does it drift against the field.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Fast zigzag, slow drift">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Ohm from the electrons">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The electrons fly about wildly, $10^6$ m/s. Without a field: no current on average.

**Step 2.** With a field: acceleration $\dfrac{eE}m$, but only for the short time $\tau$ until the next hit. Then the direction is forgotten.

**Step 3.** On average a small drift remains: $v_d=\dfrac{eE}m\tau$.

**Step 4.** Count the charge that passes: $I=neAv_d$. So $J=\dfrac{ne^2\tau}mE$: proportional to $E$.

**Step 5.** With $E=\dfrac VL$: $V=RI$ and $R=\rho\dfrac LA$, $\rho=\dfrac m{ne^2\tau}$.

**⭐ Result.** $$I=neAv_d\qquad R=\rho\frac LA\qquad R=R_0(1+\alpha\Delta T)$$

**📎 Also useful.**

- This works because the drift ($10^{-4}$ m/s) is tiny beside $10^6$ m/s: $\tau$ does not depend on $E$.
- Copper: $\tau\approx2.5\cdot10^{-14}$ s. In this time an electron flies $40$ nm, past more than $100$ atoms. In a perfect cold crystal it would hardly be stopped at all.
- The lamp is on **at once**: the field runs along the wire almost with the speed of light and pushes all electrons at the same time.
- **Warm metal:** more shaking, smaller $\tau$, larger $R$. **Warm semiconductor:** many more free electrons, smaller $R$.
- Shapes: cone $R=\frac{\rho L}{\pi ab}$. Tube from inside to outside $\frac\rho{2\pi L}\ln\frac ba$.

</details>

> 🟡 **Key idea:** Ohm's law is not a law of nature for everything. It holds if $\tau$ and $n$ stay the same.

> 🟢 **Tip:** Pulled longer: volume stays, so $R\propto L^2$, and for thickness $R\propto\frac1{r^4}$.

> 🔴 **Careful:** $\rho$ belongs to the material, $R$ to the piece. Stretching does not change $\rho$.



### ✋ Your turn

A wire of $5\ \Omega$ is pulled to three times its length. New resistance?

<details><summary>💡 Hint</summary>

Three times as long, one third as thick.

</details>

<details><summary>✅ Answer</summary>

$5\cdot9=\mathbf{45\ \Omega}$.

</details>

### 🎓 Exam level

A copper coil ($\alpha=0.004$ per K, measured from $0$ °C) is at $0$ °C and hangs at a fixed voltage. It gets warm until the current is $20\thinspace\%$ smaller. How warm is it?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Current $\times0.8$. And the resistance?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $V$ fixed: $R$ is $\dfrac1{0.8}=1.25$ times as large.

**Step 2.** $0.004\cdot\Delta T=0.25$: $T=\mathbf{62.5}$ **°C**.

**🔍 Test.** With $20\thinspace\%$ you would get $50$ °C, the usual slip. A minus of $20\thinspace\%$ in $I$ is a plus of $25\thinspace\%$ in $R$. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [M1](./02-solved-numericals.md#m1) · [M12](./02-solved-numericals.md#m12) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A10](./02-solved-numericals.md#a10) · [A14](./02-solved-numericals.md#a14) · [P11](./03-practice.md#p11) · [P13](./03-practice.md#p13) · [P15](./03-practice.md#p15) · [P22](./03-practice.md#p22) · [P34](./03-practice.md#p34) · [P41](./03-practice.md#p41) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM4](./06-iit-jee.md#jm4) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** One resistor is easy. Now many of them, in every possible net.

---

<a id="1-a-plan-for-every-circuit"></a>
## 🤿 3. Untangle the net

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $V=RI$.<br>
**The next question:** how do several resistors share voltage and current?

<img src="./assets/deep/depth3.webp" width="600" alt="3. Resistors in a row and side by side">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **In a row:** the same current. The voltages add: $R=R_1+R_2$. The large one takes the large voltage.

**Step 2.** **Side by side:** the same voltage. The currents add: $\dfrac1R=\dfrac1{R_1}+\dfrac1{R_2}$. The small one takes the large current.

**Step 3.** **The plan:** mark all points of one wire with **one letter**.

**Step 4.** Throw out what carries nothing: resistors with both ends on one letter, branches with a full capacitor.

**Step 5.** Draw the net anew with the letters. Then add step by step.

**⭐ Result.** row: $R_1+R_2\qquad$ side by side: $\dfrac{R_1R_2}{R_1+R_2}$

**📎 Also useful.**

- Capacitors add just the other way round, because $C=\frac QV$ has $V$ below.
- Divider: $V_1=V\frac{R_1}{R_1+R_2}$. Current: $I_1=I\frac{R_2}{R_1+R_2}$.
- **Power:** in a row $P=I^2R$, so the large $R$ is hotter. Side by side $P=\frac{V^2}R$, so the small one.
- A lamp "$60$ W, $230$ V" tells you its resistance: $R=\frac{V^2}P$.
- Check at the end: power of the cells $=$ power of all resistors.

</details>

> 🟡 **Key idea:** Do not trust the drawing, trust the **connections**. Two circuits that look different can be the same.

> 🟢 **Tip:** Side by side: smaller than the smallest. In a row: larger than the largest.

> 🔴 **Careful:** Use $I^2R$ if the currents are equal, $\frac{V^2}R$ if the voltages are equal. Mixing them gives the opposite answer.



### ✋ Your turn

$6\ \Omega$ in a row with a pair $3\ \Omega$ and $6\ \Omega$ side by side, at $12$ V. Current?

<details><summary>💡 Hint</summary>

First the pair.

</details>

<details><summary>✅ Answer</summary>

Pair $2\ \Omega$, together $8\ \Omega$: $\mathbf{1.5}$ **A**.

</details>

### 🎓 Exam level

Two lamps, $25$ W and $100$ W, both made for $220$ V, stand in a row at $220$ V. Take $R$ as constant. How much power does each get? What happens at $440$ V?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$R=\frac{V^2}P$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $R=1936\ \Omega$ and $484\ \Omega$, that is $4:1$.

**Step 2.** Voltages $176$ V and $44$ V. Powers $\dfrac{176^2}{1936}=\mathbf{16}$ **W** and $\dfrac{44^2}{484}=\mathbf4$ **W**. The "weak" lamp is brighter.

**Step 3.** At $440$ V the $25$ W lamp gets $352$ V: it burns out.

**🔍 Test.** Together $20$ W $=\frac{25\cdot100}{125}$. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P5](./03-practice.md#p5) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P14](./03-practice.md#p14) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P20](./03-practice.md#p20) · [P39](./03-practice.md#p39) · [JM3](./06-iit-jee.md#jm3)

⬇️ **Why go deeper?** Some nets are neither a row nor side by side. Then you need eyes for symmetry.

---

<a id="4-symmetry-in-networks"></a>
## 🤿 4. Same height, no current

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** current needs a difference in height.<br>
**The next question:** what if the net cannot be untangled?

🎬 Both sides are staircases from 12 V to 0. The blue step moves, the needle shows who is higher.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Equal heights: nothing flows across">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Bridge and symmetry">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Bridge:** two dividers side by side and a branch across.

**Step 2.** If both middle points have the same height, no current flows across. That is so for $\dfrac{R_1}{R_2}=\dfrac{R_3}{R_4}$.

**Step 3.** Then the branch across can be left out, or replaced by a wire. Both is allowed.

**Step 4.** **Mirror symmetry** along the way A–B: points that lie like mirror pictures have the same height. Fold the net together.

**Step 5.** **Mirror across** the way: all points on the mirror line lie at $\dfrac V2$.

**⭐ Result.** balance: $\dfrac{R_1}{R_2}=\dfrac{R_3}{R_4}\ \Rightarrow$ no current across

**📎 Also useful.**

- **Metre bridge:** $\frac X R=\frac{\ell}{100-\ell}$. It compares only, so the cell does not matter.
- **Cube** of twelve $R$: along an edge $\frac7{12}R$, across a face $\frac34R$, through the cube $\frac56R$.
- $n$ points, each joined with each by $R$: $\frac{2R}n$ between two of them.
- **Endless ladder** (all $R$): one step more changes nothing: $x=R+\frac{Rx}{R+x}$, $x=1.62R$.
- Star and triangle: star arm $=\frac{\text{product of the two neighbours}}{\text{sum of all three}}$.

</details>

> 🟡 **Key idea:** Points of equal potential may be joined **or** separated. Choose what makes it simpler.

> 🟢 **Tip:** First test every "diamond" for balance. Very many exam nets are hidden bridges.

> 🔴 **Careful:** Symmetry needs equal **resistors** too, not only a symmetric drawing.



### ✋ Your turn

Above $2\ \Omega$ and $4\ \Omega$, below $3\ \Omega$ and $6\ \Omega$, across $5\ \Omega$. Total resistance?

<details><summary>💡 Hint</summary>

Test the balance.

</details>

<details><summary>✅ Answer</summary>

Balanced: $6$ and $9$ side by side $=\mathbf{3.6\ \Omega}$.

</details>

### 🎓 Exam level

A hexagon with six spokes, all twelve pieces $R$. Find the resistance between two opposite corners A and B.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two mirrors.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** The mirror that swaps A and B: the centre lies at $\dfrac V2$. So do the middles of the upper and lower way. The centre gives no current to the other spokes: separate it.

**Step 2.** Three ways side by side: straight $2R$. Above $R+\dfrac{2R\cdot R}{3R}+R=\dfrac83R$. Below the same.

**Step 3.** $\dfrac1{R_{AB}}=\dfrac1{2R}+\dfrac3{8R}+\dfrac3{8R}=\dfrac5{4R}$: $R_{AB}=\mathbf{\dfrac45R}$.

**🔍 Test.** Smaller than the straight way $2R$ alone. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [M5](./02-solved-numericals.md#m5) · [M9](./02-solved-numericals.md#m9) · [A2](./02-solved-numericals.md#a2) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [P24](./03-practice.md#p24) · [P26](./03-practice.md#p26) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [P44](./03-practice.md#p44) · [JA3](./06-iit-jee.md#ja3) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** So far the cell was perfect. A real one gets warm itself.

---

<a id="5-greatest-power"></a>
## 🤿 5. The real cell

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** $P=I^2R$.<br>
**The next question:** why do the lights of a car get darker when the motor starts?

🎬 The red power has a top. The blue useful part keeps growing with R.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Power outside, and the useful part">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Cell with inner resistance">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The chemistry gives each coulomb $\varepsilon$ joule. But the current must also pass **through** the cell, resistance $r$.

**Step 2.** Current: $I=\dfrac\varepsilon{R+r}$.

**Step 3.** Outside only $V=\varepsilon-Ir$ is left. Much current: little voltage. That is the dark light.

**Step 4.** Power outside: $P=\dfrac{\varepsilon^2R}{(R+r)^2}$. Zero for $R=0$, zero for $R\to\infty$.

**Step 5.** In between is a top: derivative zero gives $R=r$, $P=\dfrac{\varepsilon^2}{4r}$.

**⭐ Result.** $$V=\varepsilon-Ir\qquad P_{max}=\frac{\varepsilon^2}{4r}\ \text{ at }R=r$$

**📎 Also useful.**

| $R$ | $P$ in $\frac{\varepsilon^2}{4r}$ | Useful part $\frac R{R+r}$ |
|---|---|---|
| $\frac r4$ | $0.64$ | $20\thinspace\%$ |
| $r$ | $1$ | $50\thinspace\%$ |
| $4r$ | $0.64$ | $80\thinspace\%$ |

- Two $R$ with the same power: $R_1R_2=r^2$.
- A power station never works at $R=r$: half of the coal would only heat the generator. A loudspeaker does: there the greatest power counts.
- $n$ cells in a row: $n\varepsilon$, $nr$. Side by side: $\varepsilon$, $\frac rn$.
- On a graph of $V$ against $I$: height at the start $\varepsilon$, steepness $-r$.

</details>

> 🟡 **Key idea:** Put $r$ as a small resistor beside a perfect cell. Then all is as before.

> 🟢 **Tip:** Short circuit: $I=\frac\varepsilon r$. Open: $V=\varepsilon$.

> 🔴 **Careful:** When a cell is being **charged**, the current runs backwards through it: $V=\varepsilon+Ir$.



### ✋ Your turn

A cell has $1.5$ V and $0.5\ \Omega$. A lamp of $2.5\ \Omega$ hangs on it. Voltage at the lamp?

<details><summary>💡 Hint</summary>

Current first.

</details>

<details><summary>✅ Answer</summary>

$0.5$ A: $\mathbf{1.25}$ **V**.

</details>

### 🎓 Exam level

A battery has $12$ V and $2\ \Omega$. For which $R$ does the outside power become $16$ W? How large can it get at most?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

An equation with two answers.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\dfrac{144R}{(R+2)^2}=16$: $R^2-5R+4=0$: $R=\mathbf{1\ \Omega}$ or $\mathbf{4\ \Omega}$.

**Step 2.** Greatest at $2\ \Omega$: $\dfrac{144}8=\mathbf{18}$ **W**.

**🔍 Test.** $1\cdot4=2^2=r^2$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [M4](./02-solved-numericals.md#m4) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P42](./03-practice.md#p42) · [JM5](./06-iit-jee.md#jm5) · [JM9](./06-iit-jee.md#jm9) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** Two different cells in one net: who feeds whom?

---

<a id="kirchhoff-and-meters"></a>
## 🤿 6. One unknown height

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** current in $=$ current out.<br>
**The next question:** what is the sure method when nothing else works?

<img src="./assets/deep/depth6.webp" width="600" alt="6. Kirchhoff and meters">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Junction:** what comes in goes out. Charge is never lost.

**Step 2.** **Loop:** once around, you are back at the same height. So all steps add to zero.

**Step 3.** The short way: call the unknown height of a point $x$.

**Step 4.** Current out through each branch: $\dfrac{x-V}R$. Their sum is zero. One equation instead of three.

**Step 5.** Any net with two ends acts like **one** cell: voltage when open, and the resistance when all cells are replaced by wires.

**⭐ Result.** $$\sum\frac{x-V_i}{R_i}=0\qquad\varepsilon=\frac{\varepsilon_1/r_1+\varepsilon_2/r_2}{1/r_1+1/r_2}$$

**📎 Also useful.**

- The second formula: cells **side by side**, with $\frac1r=\frac1{r_1}+\frac1{r_2}$.
- **Ammeter:** it must let much current pass, so a small shunt beside it: $S=\frac{I_gG}{I-I_g}$.
- **Voltmeter:** it must take little, so a large resistor in a row: $R=\frac V{I_g}-G$.
- **Potentiometer:** compares heights along a wire **without taking current**. $\frac{\varepsilon_1}{\varepsilon_2}=\frac{\ell_1}{\ell_2}$, inner resistance $r=R\left(\frac{\ell_1}{\ell_2}-1\right)$.
- Every real meter disturbs. Put it into the circuit as the resistor that it is.

</details>

> 🟡 **Key idea:** Heights instead of loops: fewer unknowns, fewer signs, fewer mistakes.

> 🟢 **Tip:** Put the zero where most wires meet.

> 🔴 **Careful:** Loops: with the current $-IR$, against it $+IR$. Through a cell from minus to plus $+\varepsilon$, no matter how the current runs.



### ✋ Your turn

A galvanometer has $100\ \Omega$ and full deflection at $1$ mA. What makes it a voltmeter up to $10$ V?

<details><summary>💡 Hint</summary>

$\frac V{I_g}-G$.

</details>

<details><summary>✅ Answer</summary>

$10\thinspace000-100=\mathbf{9900\ \Omega}$ in a row.

</details>

### 🎓 Exam level

Two cells stand side by side, plus on plus: $10$ V with $1\ \Omega$ and $4$ V with $2\ \Omega$. They feed $\frac{10}3\ \Omega$. Find all three currents.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

One unknown height $x$ at the plus side.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\dfrac{x-10}1+\dfrac{x-4}2+\dfrac{3x}{10}=0$: $1.8x=12$: $x=\dfrac{20}3$ V.

**Step 2.** First cell gives $\mathbf{3.33}$ **A**, the load takes $\mathbf2$ **A**. The second cell gets $\mathbf{1.33}$ **A**: it is being charged.

**🔍 Test.** Replacement: $\varepsilon=\frac{10+2}{1.5}=8$ V, $r=\frac23$: $\frac8{4}=2$ A. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [M8](./02-solved-numericals.md#m8) · [M14](./02-solved-numericals.md#m14) · [M15](./02-solved-numericals.md#m15) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [P12](./03-practice.md#p12) · [P23](./03-practice.md#p23) · [P25](./03-practice.md#p25) · [P30](./03-practice.md#p30) · [P37](./03-practice.md#p37) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JM10](./06-iit-jee.md#jm10) · [JA4](./06-iit-jee.md#ja4) · [JA5](./06-iit-jee.md#ja5) · [JA6](./06-iit-jee.md#ja6) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** All this is at rest. What happens in the first moments after switching on?

---

<a id="6-rc-circuits-without-solving"></a>
## 🤿 7. The first moments

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $Q=CV$ and $I=\frac{dq}{dt}$.<br>
**The next question:** how does a capacitor fill up?

🎬 The voltage climbs quickly at first, then slower and slower. The current does the opposite.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Filling a capacitor: fast, then slower">

<img src="./assets/deep/depth7.webp" width="600" alt="7. RC circuits">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Charge cannot jump. At the start an empty capacitor has no voltage: it acts like a **wire**.

**Step 2.** It fills, its voltage grows against the cell, less and less is left for the resistor: the current falls.

**Step 3.** Loop: $\varepsilon=R\dfrac{dq}{dt}+\dfrac qC$. The solution: $q=C\varepsilon\left(1-e^{-t/\tau}\right)$ with $\tau=RC$.

**Step 4.** After one $\tau$: $63\thinspace\%$. After five: $99\thinspace\%$.

**Step 5.** At the end no current flows into it: it acts like a **cut**.

**⭐ Result.** $$x(t)=x_\infty+(x_0-x_\infty)\ e^{-t/\tau}\qquad\tau=r'C$$

**📎 Also useful.**

**Without solving equations.** Every voltage and every current in a net with **one** capacitor follows the formula above. You need only three numbers:

1. $x_0$ directly after switching: the capacitor keeps its old voltage.
2. $x_\infty$ very long after: its branch is cut.
3. $r'$: what the capacitor "sees" when all cells are replaced by wires.

- Half full after $0.69\tau$.
- While it empties: $q=Q_0e^{-t/\tau}$.
- Heat while it fills: $\frac12C\varepsilon^2$, whatever $R$ is.

</details>

> 🟡 **Key idea:** Start: wire. End: cut. Between: the same curve always.

> 🟢 **Tip:** $\Omega\cdot$F $=$ s. And k$\Omega\cdot$µF $=$ ms.

> 🔴 **Careful:** A charged capacitor is at the start not a wire but a **cell** with its old voltage.



### ✋ Your turn

$100$ kΩ and $10$ µF at $9$ V. How long until $63\thinspace\%$? Current at the start?

<details><summary>💡 Hint</summary>

$\tau=RC$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf1$ **s**, and $\frac9{10^5}=\mathbf{90}$ **µA**.

</details>

### 🎓 Exam level

$12$ V, then $3$ kΩ in a row, then $6$ kΩ with $5$ µF beside it. Find the voltage of the capacitor over time, and the current of the cell at the start and at the end.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Three numbers.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $V_0=0$, $V_\infty=12\cdot\dfrac69=8$ V.

**Step 2.** $r'=\dfrac{3\cdot6}9=2$ kΩ, $\tau=10$ ms: $V=\mathbf{8\left(1-e^{-t/10\ \mathrm{ms}}\right)}$ **V**.

**Step 3.** Start: the capacitor is a wire beside the $6$ kΩ: $\dfrac{12}3=\mathbf4$ **mA**. End: $\dfrac{12}9=\mathbf{1.33}$ **mA**.

**🔍 Test.** $\tau$ is not $15$ or $30$ ms: both resistors help. Right.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13) · [A1](./02-solved-numericals.md#a1) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [P27](./03-practice.md#p27) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P40](./03-practice.md#p40) · [JA2](./06-iit-jee.md#ja2) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Where there is current there is heat. Sometimes wanted, sometimes dangerous, and always with a square.

---

<a id="7-power-for-a-village"></a>
## 🤿 8. Heat, and who pays for it

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $P=VI=I^2R$.<br>
**The next question:** why do power lines carry so many thousand volts?

🎬 Above: many charges, a hot line. Below: few charges at a great height carry the same power.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The same power, two voltages">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Power lines and safety">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A village needs the power $P$. The current in the line is $I=\dfrac PV$.

**Step 2.** The line with the resistance $R$ gets warm: $I^2R=\dfrac{P^2R}{V^2}$.

**Step 3.** So ten times the voltage: a **hundredth** of the loss. Near the houses it is lowered again (Chapter 7).

**Step 4.** Heating: water needs the energy $E$. Time $t=\dfrac E P$, and $P=\dfrac{V^2}R$: so $t\propto R$.

**Step 5.** Two coils in a row: $t_1+t_2$. Side by side: $\dfrac{t_1t_2}{t_1+t_2}$.

**⭐ Result.** $$P_{loss}=\frac{P^2R}{V^2}\qquad t\propto R\ \text{ at fixed }V$$

**📎 Also useful.**

| Voltage of the line ($100$ kW, $5\ \Omega$) | Current | Loss |
|---|---|---|
| $1000$ V | $100$ A | $50$ kW: half |
| $11\thinspace000$ V | $9.1$ A | $0.41$ kW |

**Safety.** What counts is the **current through the body**:

| Current ($50$ Hz) | Effect |
|---|---|
| $1$ mA | just felt |
| $10$ mA | muscles cramp, you cannot let go |
| from about $50$ mA | danger for the heart |

- Dry skin: some $10$ to $100$ kΩ. Wet skin: about $1$ kΩ. With $230$ V that is $230$ mA. Never touch switches with wet hands!
- **Fuse:** protects the wires from fire. A long thin wire melts at $I^2\propto r^3$, its length does not matter.
- **Residual current switch:** compares both wires and cuts at a difference of $30$ mA. It protects people.

</details>

> 🟡 **Key idea:** Loss goes with the **square** of the current.

> 🟢 **Tip:** With $I^2R$ you cannot go wrong.

> 🔴 **Careful:** In $\frac{V^2}R$ the $V$ is the voltage **across the line**, not the voltage of the station.



### ✋ Your turn

The voltage of a line is made three times as large, the power stays. What happens to the loss?

<details><summary>💡 Hint</summary>

Square.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\frac19}$.

</details>

### 🎓 Exam level

A kettle has two coils. The first alone boils the water in $10$ min, the second alone in $15$ min. How long with both in a row, and side by side?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Energy and voltage are the same, $t\propto R$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**In a row:** $R_1+R_2$: $\mathbf{25}$ **min**.

**Side by side:** the powers add: $\dfrac1t=\dfrac1{10}+\dfrac1{15}$: $t=\mathbf6$ **min**.

**🔍 Test.** Two helpers are faster than the faster one alone. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [M10](./02-solved-numericals.md#m10) · [A7](./02-solved-numericals.md#a7) · [P4](./03-practice.md#p4) · [P21](./03-practice.md#p21) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** From the village to the largest circuits that we know.

---

<a id="9-currents-in-the-sky"></a>
## 🤿 9. Currents in the sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** circuits need a source, a way there and a way back.<br>
**The next question:** are there circuits without wires?

🎬 Charges run from the moon Io to Jupiter and back, along the lines of the magnetic field.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The circuit between Io and Jupiter">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Io and Jupiter">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Thin gas in space is often **plasma**: free electrons and ions. It conducts.

**Step 2.** Jupiter's strong magnetic field sweeps over its moon **Io**. That makes a voltage of about $400\thinspace000$ V (Chapter 6 explains how).

**Step 3.** The circuit closes along the field lines: about $3$ million ampere.

**Step 4.** Where it enters the air of Jupiter, the gas glows, as in a neon lamp.

**⭐ Result.** $P=VI\approx4\cdot10^5\cdot3\cdot10^6\approx10^{12}$ W

**📎 Also useful.**

- **Aurora on Earth** is a giant gas lamp: up to a million ampere, about $100$ km above our heads.
- **Lightning:** about $30\thinspace000$ A, but for less than a thousandth of a second.
- **Voyager** has no solar cells: far from the Sun they would be useless. Radioactive plutonium keeps thermocouples warm. They gave $470$ W in $1977$ and today less than half of it. One instrument after the other must be switched off.
- **Space station:** its panels work at $160$ V and not at $12$ V. Less current, thinner and lighter cables.

</details>

> 🟡 **Key idea:** The same three questions everywhere: what lifts the charge, where does it run, where is the energy left?

> 🔵 **Note:** $10^{12}$ W is about a third of the electric power that all people together use.



### ✋ Your turn

A flash carries $30\thinspace000$ A for $0.2$ ms. How much charge?

<details><summary>💡 Hint</summary>

$q=It$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf6$ **C**.

</details>

### 🎓 Exam level

The space station needs $75$ kW. Compare the loss in a cable with $0.01\ \Omega$ at $160$ V and at $12$ V.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$I=\frac PV$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**At $160$ V:** $469$ A, loss $\mathbf{2.2}$ **kW**.

**At $12$ V:** $6250$ A, loss $\mathbf{390}$ **kW**. That is more than the station has: impossible.

**🔍 Test.** Ratio of the voltages $13.3$, squared $178$: $390/2.2=177$. Right.

</details>

🎯 **More of this kind:** [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Flow and height | 1, 2, 9 | Charge is never used up, height is. |
| The net | 3, 4, 6 | Equal heights, one unknown, sum of the currents zero. |
| Energy and time | 5, 7, 8 | Where does the power go, and how long does it take? |

### 🏁 The last dive

A battery ($12$ V, $1\ \Omega$) feeds $2\ \Omega$ in a row with a lamp of $3\ \Omega$. Beside the lamp sits an empty capacitor of $10$ µF. Find the current directly after switching on, all values long after, the time constant, and check the power. Could another lamp get more power?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. First moment: the capacitor is a wire (depth 7).
2. Long after: it is a cut. A simple row (depth 3).
3. Time constant: what does the capacitor see? (depth 7)
4. Power, and the greatest power (depths 1, 5).

</details>

<details><summary>✅ <b>Solution</b></summary>

**First moment (depth 7).** The lamp is bridged: $I=\dfrac{12}{1+2}=\mathbf4$ **A**.

**Long after (depth 3).** $I=\dfrac{12}6=\mathbf2$ **A**, lamp $\mathbf6$ **V**, capacitor $6$ V, $60$ µC.

**Time constant (depth 7).** It sees $3\ \Omega$ beside $1+2=3\ \Omega$: $1.5\ \Omega$. $\tau=\mathbf{15}$ **µs**.

**Power (depth 1).** Battery $24$ W. Inside $4$ W, resistor $8$ W, lamp $\mathbf{12}$ **W**. Sum $24$. ✓

**Another lamp? (depth 5).** For the lamp the rest is a source with $3\ \Omega$. And the lamp has $3\ \Omega$: already the best. $\dfrac{12^2}{4\cdot3}=12$ W.

**🔍 Does it make sense?** The current starts large and falls to half. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The silent submarine](https://namansinghpatel.github.io/JEE-Forge/play/current.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Power.** Power of the cells $=$ sum of all $I^2R$. The best test of all.
- **Junction.** In $=$ out, with your numbers.
- **Size.** Side by side: smaller than the smallest. In a row: larger than the largest.
- **Voltage.** No point in the net lies higher than all the cells together.
- **Limits.** $r=0$, $R\to\infty$, $t=0$, $t\to\infty$: does the formula still make sense?

</details>

> 🟢 **Tip:** kΩ with mA gives V. kΩ with µF gives ms. So you hardly need powers of ten.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **$I$ is the same** along one branch, also through thick and thin parts.
> - [ ] **Stretched:** $R\propto L^2$. Cut: $R\propto L$.
> - [ ] **Bulb:** $R=\frac{V^2}P$. In a row the **weaker** bulb is brighter.
> - [ ] **Charging a cell:** $V=\varepsilon+Ir$.
> - [ ] **$R=r$** gives the greatest power, not the greatest current.
> - [ ] **Shunt** beside, voltmeter resistor in a row.
> - [ ] **At rest:** no current through a capacitor, but there is a voltage across it.
> - [ ] **Metals:** $\alpha\gt0$. Semiconductors: $\alpha\lt0$.
> - [ ] **Kirchhoff:** walk around once, keep the signs.
> - [ ] **$\rho$** does not change when you stretch the wire.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
