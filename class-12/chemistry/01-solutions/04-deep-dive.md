# Solutions — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> Water: $K_f=1.86$, $K_b=0.52$ K kg/mol. $R=0.0821$ L atm or $0.083$ L bar per mol and K.

> 🎮 **Play the chapter:** [The clinic at the end of the world](https://namansinghpatel.github.io/JEE-Forge/play/solutions.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [How much is in it?](#units)
2. [Gas in the water](#gas-in-liquid)
3. [Two liquids, one vapour](#raoult)
4. [Friends and strangers](#6-drying-alcohol)
5. [Less vapour](#2-why-does-a-solute-lower-the)
6. [Boils later, freezes later](#3-one-picture-for-boiling-and)
7. [Count the pieces](#5-which-solution-freezes-first)
8. [The pull of the salt](#osmosis)
9. [Solutions in space](#8-solutions-in-space)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="units"></a>
## 🤿 1. How much is in it?

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** mole.<br>
**The next question:** why are there so many units for the same thing?

🎬 Left: fill up to one litre. Right: one kilogram of water, then the salt on top.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Two ways to count">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Molarity and molality">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Molarity** $M$: mol in $1$ L of **solution**. Good for measuring out, but it changes when the liquid expands.

**Step 2.** **Molality** $m$: mol for $1$ kg of **solvent**. Never changes with temperature.

**Step 3.** **Mole fraction** $x$: share of all particles. Needed for vapour.

**Step 4.** Mass percent, ppm: for labels.

**Step 5.** To change units: think of exactly $1$ L of solution or exactly $1$ kg of solvent, and write down all masses and moles.

**⭐ Result.** $m=\dfrac{1000M}{1000\rho-M\cdot M_B},\qquad M=\dfrac{10\cdot\%\cdot\rho}{M_B}$

**📎 Also useful.**

<a id="1-a-plan-for-every-question"></a>

**A plan for every question of this chapter**

| Given | First step |
|---|---|
| two units of concentration | take $1$ L of solution or $1$ kg of solvent |
| gas above a liquid | Henry |
| two liquids that evaporate | Raoult for each, add |
| solid in a solvent | count particles: $i\cdot m$ |
| $\Delta T_f$ and molar mass do not fit | $i$, then $\alpha$ |
| large molecule | osmotic pressure |
| "which has the lowest freezing point?" | largest $i\cdot m$ |

- ppm in water: mg in $1$ L.
- $1$ m in water: $x=\dfrac1{1+55.5}=0.0177$.

</details>

> 🟡 **Key idea:** Litre of solution for $M$, kilogram of solvent for $m$. This one word decides many questions.

> 🟢 **Tip:** Write units. $K_f$ needs **molality**, $\pi$ needs **molarity**.

> 🔴 **Careful:** Density $\rho$ in g/mL in these formulas, molar mass in g.



### ✋ Your turn

Sulphuric acid, $98\ \%$, density $1.84$ g/mL. Molarity?

<details><summary>💡 Hint</summary>

$\dfrac{10\cdot98\cdot1.84}{98}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{18.4}$ **M**.

</details>

### 🎓 Exam level

Glucose solution, $20\ \%$ by mass, $1.2$ g/mL. Molarity, molality, mole fraction?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$1000$ g of solution.

</details>

<details><summary>✅ <b>Solution</b></summary>

$200$ g glucose $=1.11$ mol, $800$ g water $=44.4$ mol, volume $833$ mL.

$M=\mathbf{1.33}$, $m=\mathbf{1.39}$, $x=\mathbf{0.0244}$.

**🔍 Test.** Formula: $\dfrac{10\cdot20\cdot1.2}{180}=1.33$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [M1](./02-solved-numericals.md#m1) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P17](./03-practice.md#p17) · [P31](./03-practice.md#p31) · [JM1](./06-iit-jee.md#jm1) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** A gas dissolves, too. What holds it in the bottle?

---

<a id="gas-in-liquid"></a>
## 🤿 2. Gas in the water

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** gas pressure = number of hits.<br>
**The next question:** why does a soda bottle hiss when you open it?

🎬 The piston comes down. More gas presses on the water, and more goes in.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Press gas into water">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Henry's law">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Henry:** pressure of the gas above the liquid $p=K_Hx$.

**Step 2.** Twice the pressure, twice as much dissolved gas.

**Step 3.** **Large** $K_H$: **badly** soluble (He, N$_2$). Small $K_H$: well soluble (CO$_2$).

**Step 4.** Warm water holds **less** gas: $K_H$ grows with $T$. Fish need cool water.

**Step 5.** Every gas has its own pressure: take the **partial** pressure.

**⭐ Result.** $p=K_H\thinspace x$

**📎 Also useful.**

- **Diver:** high pressure, much nitrogen in the blood. Coming up too fast: bubbles. So deep divers breathe helium and oxygen.
- High mountains: little oxygen in the blood.
- Not valid if the gas reacts with the water (HCl, NH$_3$).

</details>

> 🟡 **Key idea:** The gas outside and the gas inside are in balance.

> 🟢 **Tip:** Few gas molecules: $x\approx\dfrac{n_{\text{gas}}}{55.5}$ for $1$ L of water.

> 🔴 **Careful:** Some books write $x=K'p$: then large means well soluble. Look at the unit.



### ✋ Your turn

Nitrogen: $K_H=76{,}500$ bar, $p=0.987$ bar. Millimoles in $1$ L of water?

<details><summary>💡 Hint</summary>

$x\cdot55.5$.

</details>

<details><summary>✅ Answer</summary>

$x=1.29\times10^{-5}$: $\mathbf{0.72}$ **mmol**.

</details>

### 🎓 Exam level

A bottle with $500$ mL of soda was filled under $2.5$ atm CO$_2$ ($K_H=1.67\times10^8$ Pa). How many grams of CO$_2$ are in it, and how many after a long time in open air ($p=40$ Pa)?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two balances.

</details>

<details><summary>✅ <b>Solution</b></summary>

$x=\dfrac{2.53\times10^5}{1.67\times10^8}=1.52\times10^{-3}$; $\cdot27.8$ mol $=0.042$ mol $=\mathbf{1.85}$ **g**.

Open: $6000$ times less pressure: $\mathbf{0.3}$ **mg**.

**🔍 Test.** Flat soda. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [M2](./02-solved-numericals.md#m2) · [P4](./03-practice.md#p4) · [P32](./03-practice.md#p32) · [JM2](./06-iit-jee.md#jm2)

⬇️ **Why go deeper?** What if the dissolved thing evaporates as well?

---

<a id="raoult"></a>
## 🤿 3. Two liquids, one vapour

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** vapour pressure $p^\circ$ of a pure liquid.<br>
**The next question:** what comes out of a mixture of alcohol and water?

🎬 The mixture changes. Look at the two bars: the vapour always holds more of the red one.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Two liquids together">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Raoult's law">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Raoult:** each liquid gives $p_A=x_Ap_A^\circ$: fewer molecules at the surface, less vapour.

**Step 2.** Total $p=x_Ap_A^\circ+x_Bp_B^\circ$: a straight line.

**Step 3.** In the vapour: $y_A=\dfrac{x_Ap_A^\circ}p$.

**Step 4.** The vapour is **richer** in the one that evaporates more easily.

**Step 5.** Catch it, make it liquid, boil again: **distillation**, step by step.

**⭐ Result.** $p=x_Ap_A^\circ+x_Bp_B^\circ,\qquad y_A=\dfrac{x_Ap_A^\circ}p$

**📎 Also useful.**

- From the vapour back: $\dfrac1p=\dfrac{y_A}{p_A^\circ}+\dfrac{y_B}{p_B^\circ}$.
- Ideal mixture: $\Delta H_{mix}=0$, $\Delta V_{mix}=0$ (benzene + toluene, hexane + heptane).
- Two liquids that do **not** mix: pressures simply add: $p=p_A^\circ+p_B^\circ$: steam distillation.

</details>

> 🟡 **Key idea:** $x$ belongs to the liquid, $y$ to the vapour. Never mix them.

> 🟢 **Tip:** $\dfrac{y_A}{y_B}=\dfrac{x_A}{x_B}\cdot\dfrac{p_A^\circ}{p_B^\circ}$: the quickest way.

> 🔴 **Careful:** $y_A$: divide by the **total** pressure of the solution.



### ✋ Your turn

$p_A^\circ=100$, $p_B^\circ=50$ mm, $x_A=0.5$. $p$ and $y_A$?

<details><summary>💡 Hint</summary>

$50+25$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{75}$ **mm**, $\mathbf{0.67}$.

</details>

### 🎓 Exam level

Pure A has $450$ mm, pure B $700$ mm. The mixture has $600$ mm. Composition of liquid and vapour?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

One unknown.

</details>

<details><summary>✅ <b>Solution</b></summary>

$450x+700(1-x)=600$: $x_A=\mathbf{0.40}$.

$y_A=\dfrac{180}{600}=\mathbf{0.30}$.

**🔍 Test.** B evaporates more easily, so the vapour has more B: $0.7\gt0.6$. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M15](./02-solved-numericals.md#m15) · [A1](./02-solved-numericals.md#a1) · [A9](./02-solved-numericals.md#a9) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P20](./03-practice.md#p20) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P36](./03-practice.md#p36) · [P37](./03-practice.md#p37) · [P39](./03-practice.md#p39) · [P45](./03-practice.md#p45) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** Alcohol from wine: you never get past $95\ \%$. Why?

---

<a id="6-drying-alcohol"></a>
## 🤿 4. Friends and strangers

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** ideal: straight line.<br>
**The next question:** what if A and B do not treat each other like their own kind?

🎬 Left the curve has a top, right a valley. At the small circle distilling stops.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Friends and strangers">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Deviations and azeotropes">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Strangers** (A-B weaker than A-A and B-B): they push each other out: **more** vapour: positive deviation. $\Delta H_{mix}\gt0$, $\Delta V\gt0$.

**Step 2.** **Friends** (A-B stronger, hydrogen bond): **less** vapour: negative deviation. $\Delta H_{mix}\lt0$, $\Delta V\lt0$.

**Step 3.** Top or valley of the curve: there liquid and vapour are equal: **azeotrope**. It boils like a pure liquid.

**Step 4.** Much vapour = boils early: **minimum** boiling (ethanol + water, $95\ \%$).

**Step 5.** Little vapour: **maximum** boiling (nitric acid + water, $68\ \%$).

**⭐ Result.** positive: $p\gt$ Raoult, $\Delta H\gt0$; negative: $p\lt$ Raoult, $\Delta H\lt0$

**📎 Also useful.**

**Drying alcohol.** Distilling wine leads only to $95\%$. There liquid and vapour are equal: azeotrope. Ways out:

- take the water away with CaO
- add benzene: a new azeotrope of three liquids carries the water off
- another pressure shifts the azeotrope
- molecular sieves with holes of $3\times10^{-10}$ m let only water in

| Positive | Negative |
|---|---|
| ethanol + acetone | chloroform + acetone |
| ethanol + water | HNO$_3$ + water, HCl + water |
| CS$_2$ + acetone | phenol + aniline |
| CCl$_4$ + benzene | acetic acid + pyridine |

- Ethanol + water is a famous exception: more vapour than Raoult, and yet it gets warm on mixing, and the volume becomes smaller ($50+50$ gives about $97$ mL).

</details>

> 🟡 **Key idea:** Ask: do A and B like each other more or less than themselves?

> 🟢 **Tip:** Positive goes with positive: $\Delta p$, $\Delta H$, $\Delta V$ all have the same sign.

> 🔴 **Careful:** $\Delta S_{mix}\gt0$ and $\Delta G_{mix}\lt0$ always: otherwise they would not mix.



### ✋ Your turn

Chloroform and acetone: warm or cold on mixing?

<details><summary>💡 Hint</summary>

New hydrogen bond.

</details>

<details><summary>✅ Answer</summary>

**Warm**: $\Delta H\lt0$, negative deviation.

</details>

### 🎓 Exam level

$x_A=0.5$, $p_A^\circ=100$, $p_B^\circ=60$ mm. You measure $90$ mm. (a) Which deviation? (b) Which kind of azeotrope is possible? (c) Volume of $50$ mL + $50$ mL?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Compare with $80$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $90\gt80$: **positive**. **(b)** **minimum** boiling. **(c)** normally a little **more** than $100$ mL.

**🔍 Test.** Strangers keep a larger distance: all three fit together. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [A5](./02-solved-numericals.md#a5) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P19](./03-practice.md#p19) · [JM5](./06-iit-jee.md#jm5) · [JA1](./06-iit-jee.md#ja1) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Now dissolve something that never evaporates: salt, sugar.

---

<a id="2-why-does-a-solute-lower-the"></a>
## 🤿 5. Less vapour

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** Raoult.<br>
**The next question:** why does a dissolved solid lower the vapour pressure?

🎬 Right the red particles are already mixed in: fewer molecules leave.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Why less vapour?">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Relative lowering of vapour pressure">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A liquid evaporates because the gas has more **disorder** (entropy).

**Step 2.** A solution has already more disorder than the pure solvent. So there is less to gain by evaporating: fewer molecules leave.

**Step 3.** $p=x_Ap^\circ$, so $\dfrac{p^\circ-p}{p^\circ}=x_B$.

**Step 4.** The kind of solute does not matter, only how many particles mix in: a **colligative** property.

**Step 5.** Weigh a molecule: $\dfrac{p^\circ-p}{p^\circ}\approx\dfrac{w_BM_A}{M_Bw_A}$.

**⭐ Result.** $\dfrac{p^\circ-p}{p^\circ}=x_B$

**📎 Also useful.**

"The solute blocks the surface" is a picture that helps to remember. The real reason is the entropy.

- Exact: $\dfrac{p^\circ-p}p=\dfrac{n_B}{n_A}$ (with $p$ below!).
- Two glasses in a closed box, water and sugar water: the water slowly moves over into the sugar glass.

</details>

> 🟡 **Key idea:** Colligative: count heads, do not ask names.

> 🟢 **Tip:** With $p$ below (not $p^\circ$) the formula with $\dfrac{n_B}{n_A}$ is exact.

> 🔴 **Careful:** Non-volatile solute only. Otherwise use Raoult for both.



### ✋ Your turn

$50$ g urea ($60$) in $850$ g water, $p^\circ=23.8$ mm. New pressure?

<details><summary>💡 Hint</summary>

$0.833$ and $47.2$ mol.

</details>

<details><summary>✅ Answer</summary>

$x_B=0.0173$: $\mathbf{23.4}$ **mm**.

</details>

### 🎓 Exam level

$0.5$ g of a solid in $39$ g benzene ($78$) lowers the vapour pressure from $0.850$ to $0.845$ bar. Molar mass?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac{\Delta p}{p^\circ}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{0.005}{0.850}=0.00588=\dfrac{0.5\cdot78}{M\cdot39}$: $M=\mathbf{170}$ **g/mol**.

**🔍 Test.** $n_B=0.0029$, $n_A=0.5$: $0.0059$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [M5](./02-solved-numericals.md#m5) · [A14](./02-solved-numericals.md#a14) · [P9](./03-practice.md#p9) · [P21](./03-practice.md#p21) · [P35](./03-practice.md#p35) · [P38](./03-practice.md#p38) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** Less vapour. What does it do to boiling and freezing?

---

<a id="3-one-picture-for-boiling-and"></a>
## 🤿 6. Boils later, freezes later

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** the curve of the solution lies lower.<br>
**The next question:** why does one reason move both points?

🎬 Blue: pure water. Red: solution. It reaches $1$ atm later and meets the ice curve earlier.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: One picture for both">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Boiling point and freezing point">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Vapour pressure against temperature: the curve of the solution lies **below** the curve of the pure solvent.

**Step 2.** It reaches $1$ atm only at a higher temperature: $\Delta T_b=K_bm$.

**Step 3.** It meets the curve of the **solid** solvent at a lower temperature: $\Delta T_f=K_fm$.

**Step 4.** Ice is pure water. So while it freezes, the rest gets stronger and stronger.

**Step 5.** Weigh a molecule: $M_B=\dfrac{K_f\cdot w_B\cdot1000}{\Delta T_f\cdot w_A}$.

**⭐ Result.** $\Delta T_b=K_bm,\qquad\Delta T_f=K_fm$

**📎 Also useful.**

Freezing point: crossing with the curve of the **ice**, not with the $1$ atm line. (The coaching notes draw it wrong.)

- $K_f=\dfrac{RT_f^2M_A}{1000\thinspace\Delta H_{fus}}$. Camphor has $K_f\approx40$: good for weighing molecules.

<a id="4-approximations-and-their-lim"></a>

**Approximations and their limits**

| Formula | Good for |
|---|---|
| $\frac{p^\circ-p}{p^\circ}\approx\frac{n_B}{n_A}$ | $x_B\lt0.05$ |
| $m\approx M$ in water | below $0.1$ M |
| $\Delta T=Km$ | dilute |
| $i=2$ for NaCl | below $0.01$ m |

</details>

> 🟡 **Key idea:** The constant belongs to the **solvent**, the molality to the solute.

> 🟢 **Tip:** $\dfrac{\Delta T_f}{\Delta T_b}=\dfrac{K_f}{K_b}=3.6$ in water.

> 🔴 **Careful:** $\Delta T_f$ is a difference: $T_f=0-\Delta T_f$.



### ✋ Your turn

$18$ g glucose ($180$) in $1$ kg water. Boiling and freezing point?

<details><summary>💡 Hint</summary>

$0.1$ m.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{100.052}\ ^\circ$**C** and $\mathbf{-0.186}\ ^\circ$**C**.

</details>

### 🎓 Exam level

$1.00$ g of a substance in $50$ g benzene lowers the freezing point by $0.40$ K ($K_f=5.12$). Molar mass? And how much glycol ($62$) protects $4$ kg of cooling water down to $-10\ ^\circ$C?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\Delta T=Km$ twice.

</details>

<details><summary>✅ <b>Solution</b></summary>

$M=\dfrac{5.12\cdot1\cdot1000}{0.40\cdot50}=\mathbf{256}$ **g/mol**.

$m=\dfrac{10}{1.86}=5.38$; $\cdot4\cdot62=\mathbf{1.33}$ **kg**.

**🔍 Test.** About a quarter glycol, as on the bottle. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [M6](./02-solved-numericals.md#m6) · [M12](./02-solved-numericals.md#m12) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [A4](./02-solved-numericals.md#a4) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [P30](./03-practice.md#p30) · [P43](./03-practice.md#p43) · [P44](./03-practice.md#p44) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** Salt works twice as well as sugar. Why?

---

<a id="5-which-solution-freezes-first"></a>
## 🤿 7. Count the pieces

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** only the number counts.<br>
**The next question:** what does one unit of salt become in water?

🎬 All with the same molality. The more pieces, the deeper the bar.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Count the particles">

<img src="./assets/deep/depth7.webp" width="600" alt="7. van 't Hoff factor">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Salts fall apart: NaCl into $2$, CaCl$_2$ into $3$, Al$_2$(SO$_4$)$_3$ into $5$ pieces.

**Step 2.** **van 't Hoff factor** $i=\dfrac{\text{particles now}}{\text{particles put in}}$. All four laws get the factor $i$.

**Step 3.** Partly apart: $i=1+(n-1)\alpha$.

**Step 4.** Partly joined ($n$ become one): $i=1-\left(1-\dfrac1n\right)\alpha$: acetic acid in **benzene** makes pairs.

**Step 5.** $i=\dfrac{M_{\text{true}}}{M_{\text{found}}}$.

**⭐ Result.** $i=1+(n-1)\alpha,\qquad\Delta T_f=iK_fm$

**📎 Also useful.**

All $0.1$ m in water:

| Solution | $i\cdot m$ | $\Delta T_f$ in K |
|---|---|---|
| urea | $0.1$ | $0.186$ |
| KCl | $0.2$ | $0.372$ |
| $\mathrm{BaCl_2}$ | $0.3$ | $0.558$ |
| $\mathrm{FeCl_3}$ | $0.4$ | $0.744$ |
| $\mathrm{Al_2(SO_4)_3}$ | $0.5$ | $0.930$ |

Acetic acid lies between urea and KCl (weak acid, $i$ slightly above $1$).

- At $0.1$ m NaCl one measures $i=1.87$: ions attract each other and move as pairs for a while. For $\mathrm{MgSO_4}$ even $1.2$.
- Complexes: only what stands **outside** the bracket splits off: $\mathrm{K_4[Fe(CN)_6]}$: $5$.

</details>

> 🟡 **Key idea:** First write the equation of falling apart, then count.

> 🟢 **Tip:** JEE says "completely dissociated" if you may take the whole number.

> 🔴 **Careful:** Acids pair up in **benzene**, not in water.



### ✋ Your turn

$0.1$ m $\mathrm{K_2SO_4}$, completely apart. Freezing point?

<details><summary>💡 Hint</summary>

$i=3$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{-0.558}\ ^\circ$**C**.

</details>

### 🎓 Exam level

$2$ g benzoic acid ($122$) in $25$ g benzene lower the freezing point by $1.62$ K ($K_f=4.9$). Which share of the acid forms pairs?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Found mass, $i$, $\alpha$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$M_{\text{found}}=\dfrac{4.9\cdot2\cdot1000}{1.62\cdot25}=242$. $i=\dfrac{122}{242}=0.504$.

$1-\dfrac\alpha2=0.504$: $\alpha=\mathbf{99\ \%}$.

**🔍 Test.** Found nearly double: nearly all are pairs. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M7](./02-solved-numericals.md#m7) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A8](./02-solved-numericals.md#a8) · [A10](./02-solved-numericals.md#a10) · [A13](./02-solved-numericals.md#a13) · [P13](./03-practice.md#p13) · [P15](./03-practice.md#p15) · [P16](./03-practice.md#p16) · [P18](./03-practice.md#p18) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [P40](./03-practice.md#p40) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [JM9](./06-iit-jee.md#jm9) · [JA4](./06-iit-jee.md#ja4) · [JA5](./06-iit-jee.md#ja5) · [JA6](./06-iit-jee.md#ja6) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Some molecules are so heavy that $\Delta T$ cannot be measured. But pressure can.

---

<a id="osmosis"></a>
## 🤿 8. The pull of the salt

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** a solution wants more solvent.<br>
**The next question:** how does a tree lift water, and why must drip water be salty?

🎬 Water goes through the green skin into the sugar water until the column holds it back.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Osmosis">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Osmosis">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A skin that lets only water through: water goes to the **stronger** solution: **osmosis**.

**Step 2.** The pressure that just stops it: $\pi=icRT$, like a gas!

**Step 3.** Small numbers, large effect: $0.1$ M gives $2.5$ atm, a column of $25$ m.

**Step 4.** Same $\pi$ = **isotonic**. Stronger outside: cells shrink. Weaker: they swell and burst.

**Step 5.** Press harder than $\pi$: **reverse osmosis**: drinking water from the sea.

**⭐ Result.** $\pi=i\thinspace c\thinspace R\thinspace T$

**📎 Also useful.**

- Best way to weigh **large** molecules: measured at room temperature, and even $10^{-4}$ M gives millimetres of water.
- Mixture of two solutions: $c=\dfrac{c_1V_1+c_2V_2}{V_1+V_2}$.

<a id="7-solutions-in-the-body-and-in"></a>

**Solutions in the body and in the kitchen**

- **drip in hospital:** $0.9\%$ NaCl or $5\%$ glucose: isotonic with blood
- **raisins** in water swell, **cucumbers** in brine shrink
- **salting and sugaring** keep food: bacteria lose their water
- **diver's disease:** nitrogen bubbles in the blood when one comes up too fast
- **swollen legs** after much salt: water goes into the tissue

</details>

> 🟡 **Key idea:** Water walks to where less water is free.

> 🟢 **Tip:** $1$ atm $=10.3$ m of water. Small $\pi$: give the height.

> 🔴 **Careful:** $\pi$ needs **molarity** and kelvin. $R=0.0821$ with atm, $0.083$ with bar.



### ✋ Your turn

Glucose $5\ \%$ ($50$ g in $1$ L) at $37\ ^\circ$C. Osmotic pressure?

<details><summary>💡 Hint</summary>

$0.278$ M.

</details>

<details><summary>✅ Answer</summary>

$0.278\cdot0.0821\cdot310=\mathbf{7.1}$ **atm**.

</details>

### 🎓 Exam level

(a) $1.26$ g of a protein in $200$ mL give $2.57\times10^{-3}$ bar at $300$ K. Molar mass? (b) Which freezing point would this solution have?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\pi=\dfrac wM\dfrac{RT}V$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{1.26\cdot0.083\cdot300}{2.57\times10^{-3}\cdot0.2}=\mathbf{61{,}000}$ **g/mol**.

**(b)** $10^{-4}$ m: $\mathbf{-0.0002}\ ^\circ$**C**: nobody can measure that.

**🔍 Test.** (a) But the pressure is $2.6$ cm of water: easy to see. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [M8](./02-solved-numericals.md#m8) · [P14](./03-practice.md#p14) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [JA2](./06-iit-jee.md#ja2) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** All this also happens far away from here.

---

<a id="8-solutions-in-space"></a>
## 🤿 9. Solutions in space

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** freezing point depression, Henry.<br>
**The next question:** why can there be a liquid sea under the ice at $-160\ ^\circ$C?

🎬 Salt and ammonia keep the water liquid, the ice above keeps the heat in.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The sea of Europa">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Ocean of Europa">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Oceans under ice.** Jupiter's moon Europa has a sea below kilometres of ice. Salts and ammonia keep the water liquid: freezing point depression. Warmth comes from the tides.

**Step 2.** Water with $33\%$ ammonia by mass stays liquid down to about $-98$ °C.

**Step 3.** **Mars.** Salt streaks on slopes: perchlorates lower the freezing point of water by about $70$ K.

**Step 4.** **Titan.** Lakes of liquid methane and ethane with dissolved nitrogen. When they get warmer, nitrogen bubbles out: Henry's law.

**Step 5.** **Space suits.** Astronauts breathe pure oxygen before they go outside. So the nitrogen leaves their blood, and no bubbles form at the low pressure of the suit.

**⭐ Result.** looking for life = looking for liquid water = looking for salt

**📎 Also useful.**

- Our own sea ($3.5\ \%$ salt) freezes at $-1.9$ °C. The ice is nearly fresh, the cold salty rest sinks and drives the currents of all oceans.

</details>

> 🟡 **Key idea:** While ice grows, it leaves the salt behind: the last drops are the saltiest.

> 🔴 **Careful:** For such strong solutions $\Delta T=Km$ gives only the direction, not the number.



### ✋ Your turn

Sea water is like $0.6$ m NaCl with $i=1.9$. $\Delta T_f$?

<details><summary>💡 Hint</summary>

$iK_fm$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{2.1}$ **K** (measured $1.9$).

</details>

### 🎓 Exam level

What would $\Delta T=K_fm$ give for water with $33\ \%$ ammonia ($17$ g/mol)? Compare with the measured $98$ K.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$330$ g in $670$ g.

</details>

<details><summary>✅ <b>Solution</b></summary>

$m=\dfrac{330/17}{0.67}=29$; $\Delta T=\mathbf{54}$ **K**: far too small.

The formula is only for dilute solutions. Here the ammonia also holds the water by hydrogen bonds.

**🔍 Test.** Limits of a formula are as important as the formula. Right.

</details>

🎯 **More of this kind:** [A15](./02-solved-numericals.md#a15) · [P29](./03-practice.md#p29)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Share decides | 1, 2, 3, 4 | Henry and Raoult: what is in the liquid presses in the gas. |
| Count heads | 5, 6, 7, 8 | Only the number of particles moves vapour, boiling, freezing and osmosis. |
| Nature uses it | 9 | Salt keeps whole oceans liquid. |

### 🏁 The last dive

$5.85$ g NaCl and $18$ g glucose are dissolved in $1$ kg of water (NaCl completely apart, $300$ K, $p^\circ=26.7$ mm). (a) Moles of particles? (b) Freezing point? (c) Boiling point? (d) Vapour pressure? (e) Osmotic pressure (volume about $1$ L)? (f) The solution is cooled to $-1\ ^\circ$C. How much ice forms?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Count pieces (depth 7).
2. $K_f$, $K_b$ (depth 6).
3. $x_B$ (depth 5).
4. $\pi=cRT$ (depth 8).
5. Ice is pure water: new molality (depth 6).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $0.1\cdot2+0.1=\mathbf{0.3}$ **mol**.

**(b)** $\mathbf{-0.558}\ ^\circ$**C**.

**(c)** $\mathbf{100.16}\ ^\circ$**C**.

**(d)** $x_B=\dfrac{0.3}{55.9}=0.0054$: $\mathbf{26.56}$ **mm**.

**(e)** $0.3\cdot0.0821\cdot300=\mathbf{7.4}$ **atm**.

**(f)** Needed $\dfrac1{1.86}=0.538$ m: water left $\dfrac{0.3}{0.538}=0.558$ kg: $\mathbf{442}$ **g** of ice.

**🔍 Does it make sense?** $\dfrac{0.558}{1.0}$: the same number twice: the freezing point falls in the same ratio as the water gets less ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The clinic at the end of the world](https://namansinghpatel.github.io/JEE-Forge/play/solutions.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Litre of solution or kilogram of solvent?**
- **Pieces.** Salt: $i$ written down?
- **Direction.** Boiling up, freezing down, vapour down?
- **Liquid or vapour:** $x$ or $y$?
- **Size.** $1$ m: about $2$ K in freezing, $25$ atm osmotic pressure.

</details>

> 🟢 **Tip:** For "sort these solutions" write only $i\cdot m$ under each. Then look which property is asked.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] kg of **solvent** for $m$, litre of **solution** for $M$.
> - [ ] Large $K_H$: badly soluble.
> - [ ] $y_A$: divide by the **total** pressure of the solution.
> - [ ] Chloroform + acetone: negative deviation.
> - [ ] Positive deviation: **minimum** boiling azeotrope.
> - [ ] $\Delta T_f$ is a difference: $T_f=0-\Delta T_f$.
> - [ ] Acids pair up in **benzene**, not in water.
> - [ ] $\mathrm{Al_2(SO_4)_3}$: $5$ ions.
> - [ ] Ice is pure water.
> - [ ] $R=0.0821$ with atm, $0.083$ with bar, $8.314$ with $K_f=\frac{RT^2M}{\ldots}$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
