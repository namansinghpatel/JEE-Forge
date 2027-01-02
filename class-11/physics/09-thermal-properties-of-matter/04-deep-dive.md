# Thermal Properties of Matter — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [The polar station](https://namansinghpatel.github.io/JEE-Forge/play/thermal.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Why hot things grow](#1-why-do-bodies-expand)
2. [Slow clocks and full cups](#clocks-and-vessels)
3. [The heat bank](#2-mixing-with-ice-a-safe-plan)
4. [Boiling is a matter of pressure](#8-boiling-pressure-and-the-tri)
5. [Heat flows like current](#3-heat-flow-like-electric-curr)
6. [Slower and slower](#4-before-the-steady-state)
7. [Everything glows](#6-the-curve-of-a-black-body)
8. [How tea gets cold](#5-where-does-newton-s-law-come)
9. [The temperature of a planet](#7-greenhouse-effect)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-why-do-bodies-expand"></a>
## 🤿 1. Why hot things grow

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** atoms hold each other like balls on springs (Solids, depth 1).<br>
**The next question:** the atoms only swing more strongly when it gets hot. Why does the body grow?

🎬 Two swings in the same valley. The valley is not symmetric: the middle of the wide swing lies farther out.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Atoms swing farther outwards than inwards">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Why bodies expand">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Temperature** tells how strongly the atoms swing.

**Step 2.** A true spring would be equally strong for pulling and pressing. Then the mean distance would stay, and nothing would grow.

**Step 3.** But pressing is harder than pulling apart. So they swing a little farther **outwards**: the mean distance grows.

**Step 4.** Every length grows by the same part: $\Delta L=\alpha L\Delta T$.

**Step 5.** Area: two directions, $2\alpha$. Volume: three, $\beta=3\alpha$.

**⭐ Result.** $$\Delta L=\alpha L\Delta T\qquad\frac{\Delta A}A=2\alpha\Delta T\qquad\frac{\Delta V}V=3\alpha\Delta T$$

**📎 Also useful.**

- **Holes grow, too**, as if they were filled. Think of a photo that is enlarged.
- Two rods with a constant difference: $\alpha_1L_1=\alpha_2L_2$.
- Some alloys (invar) hardly grow: about $10^{-6}$ per K. They are used in clocks and measuring tools.
- Scales: $F=\frac95C+32$.

</details>

> 🟡 **Key idea:** Heating works like a photo copier set to $100.1\ \%$: everything grows, holes too.

> 🟢 **Tip:** A hot steel tape has longer centimetres, so it reads **too little**.

> 🔴 **Careful:** A free body gets no stress. Stress comes only if it is held (Solids, depth 7).



### ✋ Your turn

A hole of $20$ mm in a brass plate ($\alpha=2\cdot10^{-5}$ /K) is heated by $50$ K. How large is it then?

<details><summary>💡 Hint</summary>

As if it were brass.

</details>

<details><summary>✅ Answer</summary>

$20\cdot10^{-3}=0.02$ mm more: $\mathbf{20.02}$ **mm**.

</details>

### 🎓 Exam level

An iron ring with the inner diameter $998$ mm shall go over a wheel of $1000$ mm. By how much must it be heated at least? ($\alpha=1.2\cdot10^{-5}$ /K)

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

The hole of the ring grows like iron.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Needed: $2$ mm of $998$ mm.

**Step 2.** $\Delta T=\dfrac2{998\cdot1.2\cdot10^{-5}}=\mathbf{167}$ **K**.

**🔍 Test.** About $0.1\ \%$ for $100$ K: typical for metals. When it cools it sits tight without any screw. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [M2](./02-solved-numericals.md#m2) · [M4](./02-solved-numericals.md#m4) · [A5](./02-solved-numericals.md#a5) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P31](./03-practice.md#p31) · [JM2](./06-iit-jee.md#jm2)

⬇️ **Why go deeper?** Solids grow very little. Liquids grow more, and clocks feel even the little. What follows?

---

<a id="clocks-and-vessels"></a>
## 🤿 2. Slow clocks and full cups

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $\Delta L=\alpha L\Delta T$ and $\beta=3\alpha$.<br>
**The next question:** you fill a cup to the edge and warm it. Both grow. Does it run over?

🎬 The vessel gets wider, but the liquid grows more. Right: the longer pendulum swings more slowly.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: A liquid grows more than its vessel">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Liquids, vessels and clocks">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The **inside** of a vessel grows like the solid it is made of: $3\alpha V\Delta T$.

**Step 2.** The liquid grows by $\beta V\Delta T$, usually much more.

**Step 3.** So you see only the difference: $(\beta-3\alpha)V\Delta T$.

**Step 4.** **Pendulum clock:** $T\propto\sqrt L$. Small change: half the per cent, so $\dfrac{\Delta T_{clock}}{T_{clock}}=\dfrac12\alpha\Delta T$.

**Step 5.** In summer it is longer and goes **slow**.

**⭐ Result.** seen: $(\beta-3\alpha)V\Delta T\qquad$ clock: $\dfrac12\alpha\Delta T$ of the time

**📎 Also useful.**

- Density falls: $\rho=\frac{\rho_0}{1+\beta\Delta T}$. Two arms at different temperatures: $\rho_1h_1=\rho_2h_2$.
- **Water is strange:** it is densest at $4\ ^\circ$C. So a lake freezes from the top, and fish live below.
- The volume above the liquid stays constant if $\beta_{liquid}V_{liquid}=3\alpha V_{vessel}$.

</details>

> 🟡 **Key idea:** You see the **difference** of two expansions.

> 🟢 **Tip:** One day has $86400$ s. So $10^{-5}$ of it is nearly $1$ s.

> 🔴 **Careful:** Clock: the factor $\frac12$ from the root.



### ✋ Your turn

A steel pendulum clock is right at $20\ ^\circ$C. How much does it lose per day at $40\ ^\circ$C? ($\alpha=1.2\cdot10^{-5}$ /K)

<details><summary>💡 Hint</summary>

$\frac12\alpha\Delta T$.

</details>

<details><summary>✅ Answer</summary>

$\frac12\cdot1.2\cdot10^{-5}\cdot20\cdot86400=\mathbf{10.4}$ **s**.

</details>

### 🎓 Exam level

A glass flask of $1000\ \mathrm{cm^3}$ is full of mercury at $20\ ^\circ$C and is heated to $100\ ^\circ$C. How much runs out? ($\beta=18\cdot10^{-5}$ /K, glass $\alpha=9\cdot10^{-6}$ /K)

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Difference of both.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Glass: $3\alpha=2.7\cdot10^{-5}$ /K.

**Step 2.** $\beta-3\alpha=15.3\cdot10^{-5}$ /K.

**Step 3.** $1000\cdot15.3\cdot10^{-5}\cdot80=\mathbf{12.2}\ \mathrm{cm^3}$.

**🔍 Test.** Without the glass it would be $14.4$. A bit less. Right.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1) · [M3](./02-solved-numericals.md#m3) · [A7](./02-solved-numericals.md#a7) · [P15](./03-practice.md#p15) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [JM7](./06-iit-jee.md#jm7)

⬇️ **Why go deeper?** So much about size. How much **heat** does it take? And where does it go when ice melts and stays at zero?

---

<a id="2-mixing-with-ice-a-safe-plan"></a>
## 🤿 3. The heat bank

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** warming needs heat.<br>
**The next question:** you put ice into tea. Which temperature comes out? And does all the ice melt?

🎬 Equal heat per second. While the ice melts the temperature waits.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Heat goes up to a flat step, then up again">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Mixing with ice">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Heat is energy. Warming: $Q=mc\Delta T$. Water: $4200$ J per kg and degree, more than nearly everything else.

**Step 2.** Melting: $Q=mL$, **without** any change of temperature. The energy breaks the order of the atoms.

**Step 3.** Mixing in a closed vessel: what one gives, the other takes.

**Step 4.** With ice you do not know how the story ends. So keep a **bank book**: bring the water to $0\ ^\circ$C and see what it gives. Pay the ice: first to $0\ ^\circ$C, then melting.

**Step 5.** Money left: all is water, warm it with the rest. Money gone: the end is $0\ ^\circ$C, and $\dfrac{\text{available}}{L_f}$ has melted.

**⭐ Result.** $$Q=mc\Delta T\qquad Q=mL\qquad\text{given}=\text{taken}$$

**📎 Also useful.**

- Energy of motion can also pay: waterfall $gh=c\Delta T$, bullet $\frac12v^2$, brakes.
- Water value of a vessel: the mass of water that takes the same heat.
- Specific heat that changes with $T$: $Q=m\int c\ dT$.

</details>

> 🟡 **Key idea:** Count everything to $0\ ^\circ$C first. Then no case can surprise you.

> 🟢 **Tip:** In calories: $1$ g and $1$ degree is $1$ cal, melting $80$ cal, boiling $540$ cal. Much faster by hand.

> 🔴 **Careful:** A result below $0\ ^\circ$C for "water" means: not all the ice melts.



### ✋ Your turn

$200$ g water of $80\ ^\circ$C and $300$ g of $30\ ^\circ$C are mixed. Result?

<details><summary>💡 Hint</summary>

Calories.

</details>

<details><summary>✅ Answer</summary>

$\frac{16000+9000}{500}=\mathbf{50\ ^\circ}$**C**.

</details>

### 🎓 Exam level

$100$ g ice of $-10\ ^\circ$C and $200$ g water of $50\ ^\circ$C. What is the final temperature?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Bank book in joule (ice: $2100$ J/(kg K), $L_f=336$ kJ/kg).

</details>

<details><summary>✅ <b>Solution</b></summary>

| | Joule |
|---|---|
| water gives down to $0\ ^\circ$C | $42000$ |
| ice to $0\ ^\circ$C | $2100$ |
| ice melts | $33600$ |
| **left** | $6300$ |

Left is positive, so all is water: $T=\dfrac{6300}{0.3\cdot4200}=\mathbf{5\ ^\circ}$**C**.

**🔍 Test.** Between $0$ and $50$, and low, because melting eats most of it. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [B15](./02-solved-numericals.md#b15) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [M9](./02-solved-numericals.md#m9) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P8](./03-practice.md#p8) · [P20](./03-practice.md#p20) · [P22](./03-practice.md#p22) · [P43](./03-practice.md#p43) · [JM1](./06-iit-jee.md#jm1) · [JM8](./06-iit-jee.md#jm8) · [JM9](./06-iit-jee.md#jm9) · [JA1](./06-iit-jee.md#ja1) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** There is a second flat step, and it costs seven times as much: **boiling**.

---

<a id="8-boiling-pressure-and-the-tri"></a>
## 🤿 4. Boiling is a matter of pressure

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** melting costs $80$ cal per gram.<br>
**The next question:** why does steam burn worse than boiling water? And why do beans not get soft on a high mountain?

🎬 Bubbles can only grow when the vapour pushes as strongly as the outside.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: It boils when the vapour pushes as strongly as the air">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Boiling and pressure">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** To turn $1$ g of boiling water into steam costs $540$ cal. Steam gives all that back when it condenses on your skin.

**Step 2.** A bubble of vapour inside the liquid is squeezed by the outer pressure.

**Step 3.** The pressure of the vapour grows with the temperature. When it reaches the outer pressure, the bubbles live: it **boils**.

**Step 4.** Less air: it boils earlier. High mountain ($8.8$ km): about $70\ ^\circ$C. Too cold for beans.

**Step 5.** Pressure cooker (about $2$ atm): about $120\ ^\circ$C. Everything gets done faster.

**⭐ Result.** $$L_v=2260\ \mathrm{kJ/kg}=540\ \mathrm{cal/g}\qquad L_f=336\ \mathrm{kJ/kg}=80\ \mathrm{cal/g}$$

**📎 Also useful.**

- **Triple point** of water: $273.16$ K and $611$ Pa. Only there ice, water and vapour exist together.
- **Ice is special:** it takes more room than water. So under pressure it melts a little **below** $0\ ^\circ$C. A wire with weights goes through a block of ice, and the ice closes behind it. Most other solids melt later under pressure.
- Sweating cools: evaporation takes heat from the skin.

</details>

> 🟡 **Key idea:** While it boils or melts, heat flows in, but the temperature stays.

> 🟢 **Tip:** Steam into water: condensing **and** cooling. $1$ g of steam gives $540+(100-T)$ cal.

> 🔴 **Careful:** Steam of $100\ ^\circ$C is not hotter than the water, but it carries far more energy.



### ✋ Your turn

How much ice of $0\ ^\circ$C can $10$ g steam of $100\ ^\circ$C melt?

<details><summary>💡 Hint</summary>

Condense, cool to $0$.

</details>

<details><summary>✅ Answer</summary>

$10\cdot640=6400$ cal, divided by $80$: $\mathbf{80}$ **g**.

</details>

### 🎓 Exam level

A kettle with $1000$ W heats $0.5$ kg water of $20\ ^\circ$C. After which time does it boil? How long does it take then until all is gone?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two steps, two formulas.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $0.5\cdot4200\cdot80=168$ kJ: $\mathbf{168}$ **s**.

**Step 2.** $0.5\cdot2260=1130$ kJ: $\mathbf{1130}$ **s**, nearly $19$ minutes.

**🔍 Test.** $\frac{540}{80}\approx6.7$ times as long. Your mother knows that. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [P7](./03-practice.md#p7) · [P21](./03-practice.md#p21) · [A14](./02-solved-numericals.md#a14) · [JM6](./06-iit-jee.md#jm6) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** We know how much heat. Now: how **fast** does it travel through a wall?

---

<a id="3-heat-flow-like-electric-curr"></a>
## 🤿 5. Heat flows like current

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** heat goes from hot to cold.<br>
**The next question:** how much of it goes through a wall in one second?

🎬 Two rods in a row. The same heat flows through both. The bad conductor takes the larger drop of temperature.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Heat flows like current">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Conduction">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** More difference, more area, less length: $H=\dfrac{KA\Delta T}L$, in watt.

**Step 2.** Write it as $H=\dfrac{\Delta T}R$ with $R=\dfrac L{KA}$. That is **Ohm's law**!

**Step 3.** $\Delta T$ is the voltage, $H$ the current.

**Step 4.** **In a row:** same $H$, resistances add, the largest $R$ takes the largest drop.

**Step 5.** **Side by side:** same $\Delta T$, the currents add. At a joint: what comes in goes out.

**⭐ Result.** $$H=\frac{\Delta T}R\qquad R=\frac L{KA}\qquad T_{\text{joint}}=\frac{T_1R_2+T_2R_1}{R_1+R_2}$$

**📎 Also useful.**

| Electricity | Heat |
|---|---|
| $V$ | $\Delta T$ |
| $I$ | $H$ |
| $R=\frac{\rho L}A$ | $R=\frac L{KA}$ |
| junction rule | the same |

- **Hollow ball:** $R=\frac{r_2-r_1}{4\pi Kr_1r_2}$. **Pipe:** $R=\frac{\ln(r_2/r_1)}{2\pi KL}$. Add thin layers.
- **Convection:** liquids and gases carry heat by flowing. Wool stops the air from flowing, and resting air is a very bad conductor.

</details>

> 🟡 **Key idea:** Draw the resistors. Then it is a question from Class 10.

> 🟢 **Tip:** Joint of two equal pieces: the temperature lies nearer to the side of the **better** conductor.

> 🔴 **Careful:** Heat can leave through the **side** of a rod. "Insulated" means that it does not.



### ✋ Your turn

Two rods of the same size in a row: first $K$, then $2K$. Ends at $100\ ^\circ$C (at $K$) and $0\ ^\circ$C. Temperature of the joint?

<details><summary>💡 Hint</summary>

Resistances $2:1$.

</details>

<details><summary>✅ Answer</summary>

$K$ takes two thirds: $\mathbf{33\ ^\circ}$**C**.

</details>

### 🎓 Exam level

A window has $1\ \mathrm{m^2}$ of glass, $4$ mm thick ($K=0.8$). Inside face $20\ ^\circ$C, outside face $0\ ^\circ$C. Find $H$. Compare with two such panes with $5$ mm of resting air between them ($K=0.025$ W/(m K)).

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Resistances in a row.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Single:** $R=\dfrac{0.004}{0.8}=0.005$ K/W: $H=\mathbf{4000}$ **W**.

**Double:** $R=0.005+\dfrac{0.005}{0.025}+0.005=0.21$ K/W: $H=\mathbf{95}$ **W**.

**🔍 Test.** The air does nearly all the work. (In real life a layer of resting air sticks to a single pane, too. So it loses less than $4000$ W.) Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A13](./02-solved-numericals.md#a13) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P19](./03-practice.md#p19) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P32](./03-practice.md#p32) · [P34](./03-practice.md#p34) · [P41](./03-practice.md#p41) · [JM3](./06-iit-jee.md#jm3) · [JM10](./06-iit-jee.md#jm10) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** That was the steady flow. What if the wall itself **grows**, like the ice on a pond?

---

<a id="4-before-the-steady-state"></a>
## 🤿 6. Slower and slower

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** the thicker the wall, the less heat gets through.<br>
**The next question:** the first centimetre of ice comes overnight. Why not a metre in $100$ nights?

🎬 The thicker the ice, the less heat escapes, the slower it grows.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Ice on a pond: thicker and slower">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Ice on a pond">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** To freeze one more thin layer $dx$ the heat $\rho AL_fdx$ must go out.

**Step 2.** It must go through the ice that is already there: $\dfrac{KA\Delta T}x$ per second.

**Step 3.** Set equal: $\rho L_f\dfrac{dx}{dt}=\dfrac{K\Delta T}x$.

**Step 4.** Sort and add: $t=\dfrac{\rho L_f}{2K\Delta T}x^2$.

**Step 5.** Twice as thick: **four** times the time.

**⭐ Result.** $$t=\frac{\rho L_f}{2K\Delta T}x^2\qquad t\propto x^2$$

**📎 Also useful.**

- The same rule holds when warmth creeps into a body. In the time $t$ it comes about as far as $\sqrt{Dt}$, with $D=\frac K{\rho c}$.
- The warmth of the day reaches only about $10$ to $20$ cm into the ground, the warmth of summer a few metres. That is why a cellar is cool in summer.
- Twice as thick potatoes: four times as long in the oven.

</details>

> 🟡 **Key idea:** If the way itself grows, the time goes with the **square**.

> 🟢 **Tip:** From $x$ to $2x$ it takes three times as long as from $0$ to $x$.

> 🔴 **Careful:** Steady state means: the temperature at each place stays, not that it is equal everywhere.



### ✋ Your turn

$3$ cm of ice need $2$ hours. How long for $6$ cm in all?

<details><summary>💡 Hint</summary>

Square.

</details>

<details><summary>✅ Answer</summary>

$\mathbf8$ **hours**.

</details>

### 🎓 Exam level

The air is at $-10\ ^\circ$C. How long does it take until $10$ cm of ice lie on a pond of $0\ ^\circ$C? And how long for the next $10$ cm? ($K=2.2$ W/(m K), $\rho=920\ \mathrm{kg/m^3}$, $L_f=336$ kJ/kg)

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Formula once, then the square.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $t=\dfrac{920\cdot336000\cdot0.01}{2\cdot2.2\cdot10}=7.0\cdot10^4$ s $=\mathbf{19.5}$ **h**.

**Step 2.** To $20$ cm: four times, $78$ h. So the next $10$ cm take $\mathbf{59}$ **h**.

**🔍 Test.** $1$ m would take $100$ times $19.5$ h: $81$ days. That is why lakes do not freeze through. Right.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1) · [P14](./03-practice.md#p14)

⬇️ **Why go deeper?** Ice, wall, air: heat always needed a material. But the Sun warms us through **empty space**.

---

<a id="6-the-curve-of-a-black-body"></a>
## 🤿 7. Everything glows

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** hot iron glows red, hotter iron yellow.<br>
**The next question:** what does the colour tell, and how much energy comes out?

🎬 The black dot is the peak. Hotter: higher, and farther to the left.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Hotter: higher, and the peak moves to shorter waves">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Radiation of a black body">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Every body radiates, you too: infrared light. No material is needed.

**Step 2.** The peak moves with the temperature: $\lambda_{max}T=2.9\cdot10^{-3}$ m K (**Wien**).

**Step 3.** All together (area below the curve): $P=\sigma eAT^4$ (**Stefan**), with $\sigma=5.67\cdot10^{-8}$ in SI units. Twice as hot in **kelvin**: $16$ times.

**Step 4.** It also takes in radiation from the surroundings: net $\sigma eA(T^4-T_0^4)$.

**Step 5.** Who takes in well also radiates well (**Kirchhoff**): black surfaces do both, shiny ones neither.

**⭐ Result.** $$P=\sigma eAT^4\qquad\lambda_{max}T=2.9\cdot10^{-3}\ \mathrm{m\ K}$$

**📎 Also useful.**

When $T$ doubles:

1. The peak goes to half the wavelength.
2. The area grows $16$ times.
3. The peak itself is $2^5=32$ times as high (per wavelength).
4. The new curve lies above the old one **everywhere**.

- **Black body:** a small hole in a hollow body. Light goes in and does not come out. When hot, it glows brighter than all others of this temperature.

</details>

> 🟡 **Key idea:** Colour tells the temperature. Colour and power together tell the **size**.

> 🟢 **Tip:** Compare, do not calculate: $P\propto R^2T^4$.

> 🔴 **Careful:** Kelvin! From $27\ ^\circ$C to $327\ ^\circ$C is $300$ to $600$ K: $16$ times.



### ✋ Your turn

Your skin has $310$ K. Where is the peak of your radiation?

<details><summary>💡 Hint</summary>

Wien.

</details>

<details><summary>✅ Answer</summary>

$\frac{2.9\cdot10^{-3}}{310}=\mathbf{9.4}$ **µm**, infrared. Thermal cameras look there.

</details>

### 🎓 Exam level

A star has its peak at $250$ nm, the Sun at $500$ nm. The star has a tenth of the radius of the Sun. Compare their power.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Temperature from Wien, then $R^2T^4$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Half the wavelength: twice as hot.

**Step 2.** $\dfrac P{P_\odot}=\left(\dfrac1{10}\right)^2\cdot2^4=\mathbf{0.16}$.

**🔍 Test.** Hot, but small: weaker than the Sun. Such stars exist, the white dwarfs. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M14](./02-solved-numericals.md#m14) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [P30](./03-practice.md#p30) · [P33](./03-practice.md#p33) · [P36](./03-practice.md#p36) · [A6](./02-solved-numericals.md#a6) · [JM4](./06-iit-jee.md#jm4) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** A cup of tea is only a little warmer than the room. Is there a simple law for it, hidden in $T^4$?

---

<a id="5-where-does-newton-s-law-come"></a>
## 🤿 8. How tea gets cold

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** net power $\propto T^4-T_0^4$.<br>
**The next question:** how long must you wait until the tea is right?

🎬 In equal times the excess over the room falls by the same factor.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The excess falls by the same factor">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Newton's law of cooling">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Call the excess $x=T-T_0$. For small $x$: $(T_0+x)^4-T_0^4\approx4T_0^3x$.

**Step 2.** So the heat loss is in proportion to the **excess**: $\dfrac{dx}{dt}=-kx$ (**Newton**). Conduction to the air goes the same way.

**Step 3.** That means: in equal times the excess falls by the same **factor**, $x=x_0e^{-kt}$.

**Step 4.** So do not calculate with $T$, but with $T-T_0$.

**Step 5.** Example: $80\to40\to20\to10$, each in the same time.

**⭐ Result.** $$\frac{dT}{dt}=-k(T-T_0)\qquad T-T_0=(T_1-T_0)e^{-kt}$$

**📎 Also useful.**

- **How small is small?** At $T_0=300$ K and $x=30$ K the short formula for radiation is already $14\ \%$ too small.
- Quick rule for small steps: $\frac{T_1-T_2}t=k\left(\frac{T_1+T_2}2-T_0\right)$. It is an approximation. The factor method is exact.
- $k\propto\frac{\text{area}}{mc}$: small balls cool faster.

</details>

> 🟡 **Key idea:** Subtract the room first. Then it is only multiplying.

> 🟢 **Tip:** Milk first or later? Milk **first** keeps the tea warmer: a smaller excess loses less.

> 🔴 **Careful:** Newton only for a small excess. For a glowing body take $T^4$.



### ✋ Your turn

Tea cools from $80$ to $50\ ^\circ$C in $10$ min. The room has $20\ ^\circ$C. Temperature after $10$ more minutes?

<details><summary>💡 Hint</summary>

Excess $60\to30$.

</details>

<details><summary>✅ Answer</summary>

$30\to15$: $\mathbf{35\ ^\circ}$**C**.

</details>

### 🎓 Exam level

A body cools from $60$ to $50\ ^\circ$C in $10$ minutes, the room has $30\ ^\circ$C. Which temperature does it have after the next $10$ minutes?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Factor of the excess.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Excess $30\to20$: factor $\dfrac23$.

**Step 2.** $20\cdot\dfrac23=13.3$.

**Step 3.** $\mathbf{43.3\ ^\circ}$**C**.

**🔍 Test.** It loses $6.7$ degrees now, less than $10$ before. Right.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13) · [A12](./02-solved-numericals.md#a12) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [JM5](./06-iit-jee.md#jm5) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Now everything is ready for the largest question: why is the Earth just warm enough for us?

---

<a id="7-greenhouse-effect"></a>
## 🤿 9. The temperature of a planet

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** $P=\sigma AT^4$.<br>
**The next question:** the Sun shines on us for billions of years. Why do we not get hotter and hotter?

🎬 Sunlight comes in on a disc. Heat radiation leaves from the whole ball.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: A planet takes in on a disc and gives away from the whole ball">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Balance of a planet">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The Earth radiates, too. It gets warmer until it gives away as much as it takes in: **balance**.

**Step 2.** It takes in like a disc: $\pi r^2$. It gives away from the whole ball: $4\pi r^2$.

**Step 3.** At the distance $d$ from a star ($R_s,T_s$): $\sigma T_s^4\dfrac{R_s^2}{d^2}\pi r^2=\sigma T^4\cdot4\pi r^2$.

**Step 4.** So $T=T_s\sqrt{\dfrac{R_s}{2d}}$. The size of the planet does not matter.

**Step 5.** For the Earth about $280$ K. But $30\ \%$ of the light is thrown back: then $255$ K $=-18\ ^\circ$C. We have $+15\ ^\circ$C. Something keeps us warm.

**⭐ Result.** $$T=T_s\sqrt{\frac{R_s}{2d}}\qquad\text{balance: in}=\text{out}$$

**📎 Also useful.**

- **Greenhouse effect:** sunlight (peak $0.5$ µm) passes through the air. The Earth radiates at about $10$ µm. Water vapour, CO₂ and methane take in part of it and send some back. More CO₂: it must get warmer until the balance is right again.
- **Venus** has a very thick CO₂ air: about $460\ ^\circ$C, hotter than Mercury.
- **Heat shield:** $n$ black sheets between two plates: only $\frac1{n+1}$ gets through. The James Webb telescope has five thin sheets to keep the heat of the Sun away. A warm telescope would shine itself, in the infrared light it wants to see.
- **Size of stars:** Betelgeuse is cooler than the Sun ($3500$ K), but radiates about $10^5$ times as much. So its radius is about $\sqrt{10^5}\left(\frac{5800}{3500}\right)^2\approx870$ times that of the Sun.
- **Afterglow of the Big Bang:** the sky radiates like a black body of $2.7$ K, peak near $1$ mm.

</details>

> 🟡 **Key idea:** Steady temperature always means: power in $=$ power out. Write this line first.

> 🟢 **Tip:** $T\propto\frac1{\sqrt d}$: four times as far, half the temperature (in kelvin).

> 🔴 **Careful:** In: $\pi r^2$. Out: $4\pi r^2$. A flat plate in the Sun radiates from two sides.



### ✋ Your turn

Two planets of the same star, the outer one $4$ times as far away. Compare their temperatures.

<details><summary>💡 Hint</summary>

$\frac1{\sqrt d}$.

</details>

<details><summary>✅ Answer</summary>

The outer one has $\mathbf{half}$ (in kelvin).

</details>

### 🎓 Exam level

Find the temperature of the Earth without air from $T_s=5800$ K, $R_s=7\cdot10^8$ m, $d=1.5\cdot10^{11}$ m. Then with $30\ \%$ of the light thrown back.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Formula, then a factor with the fourth root.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $T=5800\sqrt{\dfrac{7\cdot10^8}{3\cdot10^{11}}}=5800\cdot0.0483=\mathbf{280}$ **K**.

**Step 2.** Only $0.7$ comes in: $T\propto\sqrt[4]{0.7}=0.915$: $\mathbf{256}$ **K**.

**🔍 Test.** $-17\ ^\circ$C. The real mean is $+15\ ^\circ$C: $32$ degrees from the greenhouse effect. Right.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [A15](./02-solved-numericals.md#a15) · [P29](./03-practice.md#p29) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [P42](./03-practice.md#p42) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45) · [JA4](./06-iit-jee.md#ja4) · [JA6](./06-iit-jee.md#ja6) · [JA8](./06-iit-jee.md#ja8) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Hot things grow | 1, 2 | Every length by the same part, and you see differences. |
| The heat bank | 3, 4, 9 | Given equals taken, in the cup and on a planet. |
| Heat on its way | 5, 6, 7, 8 | Through walls like current, through space with the fourth power. |

### 🏁 The last dive

A cool box has $0.6\ \mathrm{m^2}$ of wall, $2$ cm of foam ($K=0.02$ W/(m K)). Inside lie $0.9$ kg ice of $0\ ^\circ$C, outside it is $30\ ^\circ$C. How long does the ice last? On the way you take $0.3$ kg of ice and put it into $0.5$ kg tea of $80\ ^\circ$C: how warm is the drink? ($L_f=336$ kJ/kg) Left alone, the excess of the drink over the air changes by half in $20$ min. Which way does its temperature go?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Heat flow through the wall (depth 5), melting (depth 3).
2. Bank book in joule (depth 3).
3. Newton with a **negative** excess (depth 8).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Box (depths 5, 3).** $H=\dfrac{0.02\cdot0.6\cdot30}{0.02}=18$ W. $Q=0.9\cdot336=302$ kJ. Time $\dfrac{302400}{18}=16800$ s $=\mathbf{4.7}$ **h**.

**Drink (depth 3).** Tea to $0\ ^\circ$C gives $168$ kJ. Melting $0.3$ kg costs $100.8$ kJ. Left $67.2$ kJ for $0.8$ kg: $T=\dfrac{67200}{3360}=\mathbf{20\ ^\circ}$**C**.

**Later (depth 8).** Air $30\ ^\circ$C: the excess is $-10$. After $20$ min $-5$, so $\mathbf{25\ ^\circ}$**C**: it gets **warmer**.

**🔍 Does it make sense?** $18$ W is the power of a small lamp. Good foam! ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The polar station](https://namansinghpatel.github.io/JEE-Forge/play/thermal.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Kelvin.** Is there a $T^4$ or a $\lambda T$? Then kelvin. For differences both scales are equal.
- **Between.** A mixture lies between the two temperatures.
- **Ice left?** Then the end is exactly $0\ ^\circ$C.
- **Direction.** Better conductor: smaller drop. Thicker wall: less heat.
- **Size.** Metal grows about $0.1\ \%$ per $100$ K. $1$ kg of water and $1$ degree: $4.2$ kJ.

</details>

> 🟢 **Tip:** Mixing in calories and grams, conduction with resistances, radiation with ratios. So you need almost no large numbers.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Radiation:** kelvin.
> - [ ] **Holes** get larger when heated.
> - [ ] **Clock:** factor $\frac12$.
> - [ ] **Liquid in a vessel:** subtract $3\alpha$.
> - [ ] **Ice:** does it all melt?
> - [ ] **Steam:** condensing **and** cooling.
> - [ ] **Conductor:** the better one has the **smaller** drop of temperature.
> - [ ] **Planet:** $\pi r^2$ in, $4\pi r^2$ out.
> - [ ] **Pond:** time $\propto x^2$.
> - [ ] **Newton's law** only for a small excess.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
