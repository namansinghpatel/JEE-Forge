# Electrochemistry — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $F=96500$ C/mol, at $298$ K: $E=E^\circ-\dfrac{0.059}n\log Q$. Potentials (V): Li $-3.05$, Mg $-2.37$, Zn $-0.76$, Fe $-0.44$, Ni $-0.25$, Sn $-0.14$, H $0$, Cu $+0.34$, Ag $+0.80$, Au $+1.50$.

> 🎮 **Play the chapter:** [The expedition without a socket](https://namansinghpatel.github.io/JEE-Forge/play/electrochemistry.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Electrons on a detour](#1-a-plan-for-every-question)
2. [The ladder of metals](#standard-potentials)
3. [Volt, energy, equilibrium](#2-which-electrons-count)
4. [Nernst: what concentration does](#3-why-the-voltage-stays-consta)
5. [Ions at walking pace](#4-ions-at-walking-pace)
6. [Each ion for itself](#kohlrausch)
7. [Count the electrons](#faraday)
8. [Who goes first?](#5-overpotential)
9. [Batteries, rust and space](#6-zinc-or-tin)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 🤿 1. Electrons on a detour

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** redox: one gives electrons, one takes them.<br>
**The next question:** how do you make electricity from a reaction?

🎬 Zinc gives electrons. They must go through the wire to reach the copper.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Electrons take a detour">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Galvanic cell">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Zinc in copper sulphate: electrons jump directly, you only get heat.

**Step 2.** Separate both: the electrons must take the way through the **wire**. That is the current.

**Step 3.** **Anode:** oxidation, here minus. **Cathode:** reduction, here plus.

**Step 4.** The **salt bridge** lets ions through and keeps both sides neutral. Without it the cell stops at once.

**Step 5.** Short: anode left, cathode right: $\mathrm{Zn|Zn^{2+}||Cu^{2+}|Cu}$.

**⭐ Result.** anode: oxidation, $\quad$ cathode: reduction (always!)

**📎 Also useful.**

**A plan for every question of this chapter**

| Asked | First step |
|---|---|
| voltage of a cell | which one is the cathode? then Nernst |
| $K$, $\Delta G^\circ$ | $nE^\circ$ of the whole cell |
| new half reaction | add $nE^\circ$ |
| $K_{sp}$, $K_a$, pH | tiny concentration inside Nernst |
| $\Lambda_m^\circ$ of a weak acid | Kohlrausch with three strong ones |
| mass, volume, time | moles of electrons first |
| products of electrolysis | list ions **and water** at each electrode |

- Bridge: KCl or NH$_4$NO$_3$ (both ions walk equally fast). No chloride if there is silver: AgCl would close it.

</details>

> 🟡 **Key idea:** **An**ode **ox**idation, **red**uction **cat**hode: an ox, a red cat.

> 🟢 **Tip:** Electrons in the wire: from minus to plus, from anode to cathode.

> 🔴 **Careful:** In **electrolysis** the anode is plus. Oxidation there stays.



### ✋ Your turn

$\mathrm{Fe|Fe^{2+}||Ag^+|Ag}$: what happens at each side?

<details><summary>💡 Hint</summary>

Left oxidation.

</details>

<details><summary>✅ Answer</summary>

$\mathrm{Fe\to Fe^{2+}+2e^-}$; $\mathrm{Ag^++e^-\to Ag}$.

</details>

### 🎓 Exam level

While the Daniell cell runs, how do the masses of both rods, the concentrations and the ions in the bridge (K$^+$, Cl$^-$) change?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Follow the charge.

</details>

<details><summary>✅ <b>Solution</b></summary>

Zinc rod lighter, copper rod heavier. $[\mathrm{Zn^{2+}}]$ up, $[\mathrm{Cu^{2+}}]$ down.

Left plus ions appear: **Cl$^-$** goes left. Right they vanish: **K$^+$** goes right.

**🔍 Test.** Minus ions always walk to the **an**ode: **an**ions. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P31](./03-practice.md#p31) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** How large is the voltage?

---

<a id="standard-potentials"></a>
## 🤿 2. The ladder of metals

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** anode gives, cathode takes.<br>
**The next question:** who gives to whom, and with which voltage?

🎬 Electrons fall down the ladder by themselves. The height is the voltage.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: The ladder of metals">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Standard potentials">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Every half cell is compared with hydrogen ($0$ V): **reduction** potential $E^\circ$.

**Step 2.** Very negative: likes to give electrons: strong **reducer** (Li, Mg, Zn). Very positive: strong oxidiser (F$_2$, Au$^{3+}$).

**Step 3.** Cell: $E^\circ=E^\circ_{\text{cathode}}-E^\circ_{\text{anode}}$. Positive: it runs by itself.

**Step 4.** Zn: $-0.76$, Cu: $+0.34$: $1.10$ V.

**Step 5.** Metals above hydrogen dissolve in acid and make H$_2$. Cu, Ag, Au do not.

**⭐ Result.** $E^\circ_{\text{cell}}=E^\circ_{\text{cathode}}-E^\circ_{\text{anode}}$

**📎 Also useful.**

- Who can store what? Copper sulphate in an iron pot: no: iron gives electrons to copper. In a silver pot: yes.
- HNO$_3$ dissolves copper: not with H$^+$, but with nitrate ($+0.96$ V).

</details>

> 🟡 **Key idea:** The more negative one is the anode.

> 🟢 **Tip:** Use the table values as they stand, never turn signs by hand.

> 🔴 **Careful:** $E^\circ$ is never multiplied, even if you multiply the equation.



### ✋ Your turn

Cell of magnesium and nickel?

<details><summary>💡 Hint</summary>

$-0.25-(-2.37)$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{2.12}$ **V**.

</details>

### 🎓 Exam level

Can you store (a) silver nitrate in a copper pot, (b) zinc sulphate in a tin pot? (c) Which of Zn, Cu, Ag, Sn free hydrogen from dilute acid?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Cell voltage positive?

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $0.80-0.34=+0.46$: copper dissolves: **no**. **(b)** Tin as anode: $-0.76+0.14=-0.62$: nothing happens: **yes**. **(c)** **Zn, Sn**.

**🔍 Test.** A higher metal on the ladder pushes a lower one out of its solution. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [M1](./02-solved-numericals.md#m1) · [P3](./03-practice.md#p3) · [P5](./03-practice.md#p5) · [P17](./03-practice.md#p17) · [JM7](./06-iit-jee.md#jm7) · [JA2](./06-iit-jee.md#ja2) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** What does a volt tell about energy and equilibrium?

---

<a id="2-which-electrons-count"></a>
## 🤿 3. Volt, energy, equilibrium

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $E^\circ$.<br>
**The next question:** how much work is in a cell, and how far does the reaction go?

🎬 The height is the voltage, the width the number of electrons. Only the areas add.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Add n·E, not E">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Gibbs energy and potentials">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Work = charge $\times$ voltage: $\Delta G=-nFE$.

**Step 2.** At equilibrium: $\log K=\dfrac{nE^\circ}{0.059}$.

**Step 3.** $n$ is the number of electrons in the equation **as written**.

**Step 4.** New half reaction from two others: $n_3E_3^\circ=n_1E_1^\circ+n_2E_2^\circ$ (add $nE^\circ$, not $E^\circ$).

**Step 5.** Small volts, gigantic $K$: $1.1$ V with $n=2$: $10^{37}$.

**⭐ Result.** $\Delta G^\circ=-nFE^\circ=-RT\ln K$

**📎 Also useful.**

$\mathrm{Zn+2Ag^+\to Zn^{2+}+2Ag}$: $n=2$, $Q=\dfrac{[\mathrm{Zn^{2+}}]}{[\mathrm{Ag^+}]^2}$. Half as large: $n=1$, $Q'=\sqrt Q$. $E$ is the same, $\Delta G$ is half. **$E$ does not depend on how you write the equation. $\Delta G$ and $K$ do.**

- Temperature: $\Delta S=nF\dfrac{dE}{dT}$, $\Delta H=-nFE+nFT\dfrac{dE}{dT}$.
- Efficiency of a fuel cell: $\dfrac{\Delta G}{\Delta H}$.
- **Falls apart by itself?** In a row $\mathrm A\to\mathrm B\to\mathrm C$: if the right potential is larger than the left one, B reacts with itself (Cu$^+$, Mn$^{3+}$, ClO$^-$).

</details>

> 🟡 **Key idea:** Potentials are heights, energies are heights $\times$ electrons. Only energies add.

> 🟢 **Tip:** $n=1$: every $0.059$ V is one power of ten in $K$.

> 🔴 **Careful:** For a **cell** simply subtract. The rule with $nE^\circ$ is for a new **half** reaction.



### ✋ Your turn

Daniell cell: $\Delta G^\circ$?

<details><summary>💡 Hint</summary>

$n=2$.

</details>

<details><summary>✅ Answer</summary>

$-2\cdot96500\cdot1.10=\mathbf{-212}$ **kJ**.

</details>

### 🎓 Exam level

$\mathrm{Cu^{2+}\to Cu^+}$: $+0.15$ V, $\mathrm{Cu^+\to Cu}$: $+0.52$ V. (a) $E^\circ$ for $\mathrm{Cu^{2+}\to Cu}$? (b) $K$ of $\mathrm{2Cu^+\to Cu^{2+}+Cu}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $nE$. (b) A cell.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{0.15+0.52}2=\mathbf{0.335}$ **V**.

**(b)** $0.52-0.15=0.37$ V, $n=1$: $\log K=6.27$: $K=\mathbf{1.9\times10^6}$.

**🔍 Test.** So Cu$^+$ cannot live in water: everybody knows only blue Cu$^{2+}$. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [M4](./02-solved-numericals.md#m4) · [M14](./02-solved-numericals.md#m14) · [M15](./02-solved-numericals.md#m15) · [A1](./02-solved-numericals.md#a1) · [A6](./02-solved-numericals.md#a6) · [A12](./02-solved-numericals.md#a12) · [A13](./02-solved-numericals.md#a13) · [P6](./03-practice.md#p6) · [P16](./03-practice.md#p16) · [P20](./03-practice.md#p20) · [P30](./03-practice.md#p30) · [P33](./03-practice.md#p33) · [P43](./03-practice.md#p43) · [P44](./03-practice.md#p44) · [JM1](./06-iit-jee.md#jm1) · [JM6](./06-iit-jee.md#jm6) · [JA3](./06-iit-jee.md#ja3) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** $E^\circ$ is for $1$ M everywhere. Real cells run down.

---

<a id="3-why-the-voltage-stays-consta"></a>
## 🤿 4. Nernst: what concentration does

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $\Delta G=\Delta G^\circ+RT\ln Q$.<br>
**The next question:** why does a battery stay at $1.5$ V for so long and then die suddenly?

🎬 The voltage hardly moves, until practically everything is used up.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Long steady, then over">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Nernst equation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $E=E^\circ-\dfrac{0.059}n\log Q$.

**Step 2.** $Q$: products over reactants, powers as in the equation, solids $=1$, gases in bar.

**Step 3.** The logarithm makes the cell calm: $10$ times change: only $0.03$ V ($n=2$).

**Step 4.** Empty: $E=0$, then $Q=K$.

**Step 5.** **Turn it round:** measure $E$ and find a tiny concentration: pH, $K_{sp}$, $K_a$. Hydrogen electrode: $E=-0.059\cdot$pH.

**⭐ Result.** $E=E^\circ-\dfrac{0.059}n\log Q$

**📎 Also useful.**

$E=1.10-0.03\log\dfrac{[\mathrm{Zn^{2+}}]}{[\mathrm{Cu^{2+}}]}$, both $1$ M at the start:

| Used up | $Q$ | $E$ |
|---|---|---|
| $0\%$ | $1$ | $1.100$ |
| $50\%$ | $3$ | $1.086$ |
| $90\%$ | $19$ | $1.062$ |
| $99\%$ | $199$ | $1.031$ |
| $99.99\%$ | $2\times10^4$ | $0.971$ |

Only when practically all $\mathrm{Cu^{2+}}$ is gone does $E$ break down: $K=10^{37}$.

- **Concentration cell:** same metal on both sides: $E=\dfrac{0.059}n\log\dfrac{c_{\text{strong}}}{c_{\text{weak}}}$; the **weak** side is the anode.
- Silver with a coat of AgCl: $E^\circ_{\mathrm{AgCl}}=0.80+0.059\log K_{sp}=0.22$ V.

</details>

> 🟡 **Key idea:** More reactant, more voltage. More product, less voltage.

> 🟢 **Tip:** $1\to10$: $59$ mV divided by $n$. Do it in your head.

> 🔴 **Careful:** Empty battery: $E=0$, not $E^\circ=0$.



### ✋ Your turn

$\mathrm{Cu^{2+}}$ diluted to $0.01$ M. Potential of the copper electrode?

<details><summary>💡 Hint</summary>

$-0.03\cdot2$.

</details>

<details><summary>✅ Answer</summary>

$0.34-0.06=\mathbf{0.28}$ **V**.

</details>

### 🎓 Exam level

$\mathrm{Mg|Mg^{2+}(0.13\ M)||Ag^+(10^{-4}\ M)|Ag}$, $E^\circ=3.17$ V. (a) $E$? (b) $\mathrm{AgCl+e^-\to Ag+Cl^-}$ has $0.222$ V. Find $K_{sp}$ of AgCl.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$n=2$, silver squared.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $Q=\dfrac{0.13}{10^{-8}}=1.3\times10^7$: $3.17-0.0295\cdot7.11=\mathbf{2.96}$ **V**.

**(b)** $0.222-0.80=-0.578$: $\log K=-9.8$: $\mathbf{1.6\times10^{-10}}$.

**🔍 Test.** Table: $1.8\times10^{-10}$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M7](./02-solved-numericals.md#m7) · [M12](./02-solved-numericals.md#m12) · [M13](./02-solved-numericals.md#m13) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A8](./02-solved-numericals.md#a8) · [A11](./02-solved-numericals.md#a11) · [P4](./03-practice.md#p4) · [P14](./03-practice.md#p14) · [P26](./03-practice.md#p26) · [P29](./03-practice.md#p29) · [P32](./03-practice.md#p32) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JM5](./06-iit-jee.md#jm5) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** The circuit also goes through the liquid. How well does it conduct?

---

<a id="4-ions-at-walking-pace"></a>
## 🤿 5. Ions at walking pace

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** ions carry the current in water.<br>
**The next question:** why does dilution make the conductivity fall, but the molar conductivity rise?

🎬 Li with its thick coat of water is slow, K faster, and the proton hops from hand to hand.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Ions swim">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Conductivity of solutions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Conductivity** $\kappa=\dfrac1R\cdot\dfrac lA$. $\dfrac lA$ is the cell constant, found with known KCl.

**Step 2.** **Molar conductivity** $\Lambda_m=\dfrac{1000\thinspace\kappa}M$ (S cm$^2$/mol): what one mole does.

**Step 3.** Dilution: fewer ions in each cm³: $\kappa$ **falls**. But the ions disturb each other less: $\Lambda_m$ **rises**.

**Step 4.** An ion moves only a few thousandths of a millimetre per second at $1$ V/cm.

**Step 5.** $\mathrm{H^+}$ and $\mathrm{OH^-}$ need not swim: a proton hops onto the next water molecule, and there another one leaves.

**⭐ Result.** $\Lambda_m=\dfrac{1000\thinspace\kappa}M$

**📎 Also useful.**

| Ion | $\lambda^\circ$ | Reason |
|---|---|---|
| $\mathrm{H^+}$ | $350$ | hands on |
| $\mathrm{OH^-}$ | $199$ | hands on |
| $\mathrm{K^+}$ | $73.5$ | thin water coat |
| $\mathrm{Na^+}$ | $50$ | |
| $\mathrm{Li^+}$ | $39$ | small, so a **thick** water coat |

The small $\mathrm{Li^+}$ is the slowest alkali ion in water. A favourite question.

- **Titration by conductivity:** acid + base: fast H$^+$ is replaced by slow Na$^+$: the line falls, then rises with OH$^-$: a V. The tip is the end point.
- Metals conduct worse when hot, solutions better.

</details>

> 🟡 **Key idea:** $\kappa$: one cubic centimetre. $\Lambda_m$: one mole.

> 🟢 **Tip:** SI: $\Lambda_m=\dfrac\kappa{1000M}$ with $\kappa$ in S/m gives S m²/mol.

> 🔴 **Careful:** S cm² and S m²: factor $10^4$.



### ✋ Your turn

$0.1$ M solution, $\kappa=0.0129$ S/cm. $\Lambda_m$?

<details><summary>💡 Hint</summary>

$\cdot1000\div0.1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{129}$ **S cm²/mol**.

</details>

### 🎓 Exam level

A cell with $0.1$ M KCl ($\kappa=1.29$ S/m) has $100\ \Omega$. With $0.02$ M KCl it has $520\ \Omega$. $\kappa$ and $\Lambda_m$ of the second solution?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Cell constant first.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac lA=1.29\cdot100=129\ \mathrm{m^{-1}}$. $\kappa=\dfrac{129}{520}=\mathbf{0.248}$ **S/m**.

$\Lambda_m=\dfrac{0.248}{20}=0.0124\ \mathrm{S\thinspace m^2}=\mathbf{124}$ **S cm²/mol**.

**🔍 Test.** Five times thinner: $\kappa$ smaller, $\Lambda_m$ nearly the same. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [M5](./02-solved-numericals.md#m5) · [A14](./02-solved-numericals.md#a14) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P21](./03-practice.md#p21) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [P45](./03-practice.md#p45) · [JM9](./06-iit-jee.md#jm9) · [JA1](./06-iit-jee.md#ja1) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Weak acids behave strangely: their $\Lambda_m$ shoots up. How do you find their limit?

---

<a id="kohlrausch"></a>
## 🤿 6. Each ion for itself

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $\Lambda_m$ rises on dilution.<br>
**The next question:** how do you measure what can never be reached?

🎬 Strong: a straight line that you can draw to the end. Weak: a curve that runs away at the left.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Strong and weak">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Kohlrausch law">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Strong: $\Lambda_m=\Lambda_m^\circ-A\sqrt c$: a straight line, read $\Lambda_m^\circ$ at the axis.

**Step 2.** Weak: with dilution more and more molecules fall apart: no straight line.

**Step 3.** **Kohlrausch:** very dilute, each ion walks for itself: $\Lambda_m^\circ=\nu_+\lambda_+^\circ+\nu_-\lambda_-^\circ$.

**Step 4.** So for acetic acid: $\Lambda^\circ(\mathrm{HCl})+\Lambda^\circ(\mathrm{NaAc})-\Lambda^\circ(\mathrm{NaCl})$.

**Step 5.** Then $\alpha=\dfrac{\Lambda_m}{\Lambda_m^\circ}$ and $K_a=\dfrac{c\alpha^2}{1-\alpha}$.

**⭐ Result.** $\alpha=\dfrac{\Lambda_m}{\Lambda_m^\circ},\qquad K_a=\dfrac{c\alpha^2}{1-\alpha}$

**📎 Also useful.**

- Badly soluble salt: the saturated solution is so dilute that $\Lambda_m=\Lambda_m^\circ$: solubility $s=\dfrac{1000\kappa}{\Lambda_m^\circ}$.
- $\mathrm{CaCl_2}$: $\lambda^\circ(\mathrm{Ca^{2+}})+2\lambda^\circ(\mathrm{Cl^-})$.

</details>

> 🟡 **Key idea:** Ions are bricks: add and subtract until the wanted pair is left.

> 🟢 **Tip:** Write the three salts as ions and cancel: no formula to learn.

> 🔴 **Careful:** Subtract the conductivity of the water itself for very dilute solutions.



### ✋ Your turn

$\Lambda^\circ$: HCl $426$, NaAc $91$, NaCl $126$. Acetic acid?

<details><summary>💡 Hint</summary>

$426+91-126$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{391}$ **S cm²/mol**.

</details>

### 🎓 Exam level

$0.00103$ M acetic acid has $\kappa=4.95\times10^{-5}$ S/cm. $\alpha$ and $K_a$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\Lambda_m$ first.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\Lambda_m=\dfrac{0.0495}{0.00103}=48.1$. $\alpha=\dfrac{48.1}{390.5}=\mathbf{0.123}$.

$K_a=\dfrac{0.00103\cdot0.0152}{0.877}=\mathbf{1.78\times10^{-5}}$.

**🔍 Test.** The table value. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [M6](./02-solved-numericals.md#m6) · [A4](./02-solved-numericals.md#a4) · [A9](./02-solved-numericals.md#a9) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [JM10](./06-iit-jee.md#jm10) · [JA5](./06-iit-jee.md#ja5) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Now the other way round: electricity makes chemistry.

---

<a id="faraday"></a>
## 🤿 7. Count the electrons

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** charge $=I\cdot t$.<br>
**The next question:** how many grams does a current make?

🎬 Each copper ion needs two electrons. The right rod grows.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Count the electrons">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Faraday's laws">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Electrolysis:** a source pushes electrons against their will.

**Step 2.** One mole of electrons: $F=96500$ C.

**Step 3.** Moles of electrons $=\dfrac{It}F$. Divide by $z$: moles of product.

**Step 4.** $m=\dfrac{M\cdot I\cdot t}{z\cdot F}$.

**Step 5.** Cells in a row: the same charge, so $\dfrac mM z$ is the same everywhere.

**⭐ Result.** $m=\dfrac{M\thinspace I\thinspace t}{z\thinspace F}$

**📎 Also useful.**

- Gases: H$_2$: $2$ electrons, O$_2$: $4$, Cl$_2$: $2$. At STP $22.4$ L/mol.
- Efficiency (current yield): real mass $\div$ calculated mass.
- $1$ F gives $108$ g Ag, $31.75$ g Cu, $9$ g Al, $1$ g H$_2$, $8$ g O$_2$.

</details>

> 🟡 **Key idea:** Coulomb → moles of electrons → moles → grams. Always this way.

> 🟢 **Tip:** $26.8$ ampere hours are one mole of electrons.

> 🔴 **Careful:** Seconds, not minutes!



### ✋ Your turn

$1.5$ A for $10$ min through copper sulphate. Mass of copper?

<details><summary>💡 Hint</summary>

$900$ C.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{900}{96500}\cdot\dfrac{63.5}2=\mathbf{0.296}$ **g**.

</details>

### 🎓 Exam level

Three cells in a row: ZnSO$_4$, AgNO$_3$, CuSO$_4$, $1.5$ A. $1.45$ g silver appear. How long, and how much Cu and Zn?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Moles of electrons.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{1.45}{108}=0.01343$ mol: $t=\dfrac{0.01343\cdot96500}{1.5}=\mathbf{864}$ **s**.

Cu: $0.00671\cdot63.5=\mathbf{0.426}$ **g**. Zn: $0.00671\cdot65.4=\mathbf{0.439}$ **g**.

**🔍 Test.** Half as many moles of Cu as of Ag. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [A5](./02-solved-numericals.md#a5) · [A15](./02-solved-numericals.md#a15) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P18](./03-practice.md#p18) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [P39](./03-practice.md#p39) · [JM8](./06-iit-jee.md#jm8)

⬇️ **Why go deeper?** In salt water there are Na$^+$, Cl$^-$ **and** water. Who reacts?

---

<a id="5-overpotential"></a>
## 🤿 8. Who goes first?

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** ladder of potentials.<br>
**The next question:** why does salt water give chlorine and not oxygen?

🎬 Left yellow-green chlorine, right hydrogen. Sodium never appears in water.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Who goes first?">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Products of electrolysis">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Cathode:** the one that is reduced most easily (largest $E$). Cu$^{2+}$, Ag$^+$ come out. Na$^+$, Mg$^{2+}$, Al$^{3+}$ do not: water gives **H$_2$**.

**Step 2.** **Anode:** the one that is oxidised most easily. Cl$^-$, Br$^-$, I$^-$ react. SO$_4^{2-}$, NO$_3^-$ never: water gives **O$_2$**.

**Step 3.** Water should be oxidised at $1.23$ V (at pH $7$ even at $0.82$ V), chloride only at $1.36$ V. In fact $\mathrm{Cl_2}$ comes out.

**Step 4.** **Reason:** oxygen needs four electrons and several steps. This costs an extra $0.4$ to $0.6$ V on graphite or platinum: **overpotential**. Chlorine needs hardly any.

**Step 5.** A rod of copper as anode dissolves itself: that is how copper is purified.

**⭐ Result.** write down all ions **and water**, then choose

**📎 Also useful.**

| Electrolysis of | Cathode | Anode | left |
|---|---|---|---|
| NaCl melt | Na | Cl$_2$ | |
| NaCl in water | H$_2$ | Cl$_2$ | NaOH |
| Na$_2$SO$_4$, dilute H$_2$SO$_4$ | H$_2$ | O$_2$ | stronger |
| CuSO$_4$ (Pt) | Cu | O$_2$ | H$_2$SO$_4$ |
| CuSO$_4$ (Cu rods) | Cu | Cu dissolves | the same |
| AgNO$_3$ (Pt) | Ag | O$_2$ | HNO$_3$ |

- very dilute NaCl: mostly $\mathrm{O_2}$
- hydrogen on mercury: large overpotential, so Na can form as an amalgam
- H$_2$SO$_4$ of $50\ \%$: S$_2$O$_8^{2-}$ at the anode

</details>

> 🟡 **Key idea:** Melt: no water, so the metal comes. Solution: water plays along.

> 🟢 **Tip:** pH: H$_2$ leaves OH$^-$ behind, O$_2$ leaves H$^+$ behind.

> 🔴 **Careful:** Halide ions before water. F$^-$ is the exception: never.



### ✋ Your turn

Electrolysis of K$_2$SO$_4$ in water with platinum: products?

<details><summary>💡 Hint</summary>

Neither K$^+$ nor SO$_4^{2-}$.

</details>

<details><summary>✅ Answer</summary>

**H$_2$** and **O$_2$**, $2:1$.

</details>

### 🎓 Exam level

$500$ mL of neutral NaCl solution, $0.965$ A for $100$ s. pH afterwards? Volume of H$_2$ at STP?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Electrons = OH$^-$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{96.5}{96500}=10^{-3}$ mol OH$^-$ in $0.5$ L: $2\times10^{-3}$ M: pH $=\mathbf{11.3}$.

H$_2$: $5\times10^{-4}$ mol: $\mathbf{11.2}$ **mL**.

**🔍 Test.** Chlorine must be led away, otherwise it eats the base again. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [A7](./02-solved-numericals.md#a7) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38)

⬇️ **Why go deeper?** And where does all this happen in real life?

---

<a id="6-zinc-or-tin"></a>
## 🤿 9. Batteries, rust and space

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** the less noble metal is the anode.<br>
**The next question:** why does a scratched tin can rust faster than bare iron?

🎬 Left zinc dies for the iron. Right the iron dies for the tin.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Zinc or tin on iron">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Corrosion and protection">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Rust** is a small battery: iron is the anode, oxygen with water the cathode. Salt makes it faster.

**Step 2.** **Zinc** ($-0.76$) is less noble than iron ($-0.44$): zinc dissolves, iron is the cathode and safe.

**Step 3.** **Tin** ($-0.14$) is nobler: at a scratch **iron** is the anode and rusts faster than without tin.

**Step 4.** Ships and pipelines carry blocks of Mg or Zn. They are eaten up instead of the steel.

**Step 5.** **Lead battery:** both plates become PbSO$_4$, acid is used up. Charging turns it back.

**⭐ Result.** $\mathrm{Pb+PbO_2+2H_2SO_4\to2PbSO_4+2H_2O}$

**📎 Also useful.**

<a id="7-the-lead-battery-in-numbers"></a>

**The lead battery in numbers**

- density of the acid: $1.28$ g/mL full, $1.12$ empty
- $2$ mol electrons use $2$ mol $\mathrm{H_2SO_4}$ and make $2$ mol water
- $12$ V: six cells in series
- $1$ Ah $=3600$ C

**Other cells:** dry cell $1.5$ V (Zn, MnO$_2$), mercury button cell $1.35$ V constant (no ions in the equation), lithium ion $3.7$ V, fuel cell $1.23$ V.

<a id="8-electricity-in-space"></a>

**Electricity in space**

- **Apollo and the Space Shuttle** had hydrogen fuel cells: electricity **and** drinking water for the crew. The accident of Apollo 13 began with an oxygen tank of these fuel cells.
- **Oxygen on the space station** comes from electrolysis of water: $1$ kg oxygen per person and day needs about $140$ A all day long.
- **Oxygen on Mars:** the device MOXIE split $\mathrm{CO_2}$ of the Martian air at $800$ °C: cathode $\mathrm{2CO_2+4e^-\to2CO+2O^{2-}}$, anode $\mathrm{2O^{2-}\to O_2+4e^-}$.
- **Satellites** in low orbits live on lithium batteries, charged by the Sun $15$ times a day. Lithium: lowest potential and lightest metal.

</details>

> 🟡 **Key idea:** The less noble metal is eaten. Choose who it should be.

> 🟢 **Tip:** Fuel cell: O$_2$ needs $4$ electrons: $1$ A for a day uses $7.2$ g of oxygen.

> 🔴 **Careful:** Painting is enough only until the first scratch.



### ✋ Your turn

Iron pipe in the ground: protect it with Mg, Cu or Sn blocks?

<details><summary>💡 Hint</summary>

Less noble than iron.

</details>

<details><summary>✅ Answer</summary>

**Mg**.

</details>

### 🎓 Exam level

A car battery gives $100$ Ah. How much lead and how much sulphuric acid does it use up (all six cells in a row)?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Moles of electrons, each cell.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{360000}{96500}=3.73$ mol of electrons in **each** cell.

Pb: $\dfrac{3.73}2\cdot207=386$ g, six cells: $\mathbf{2.3}$ **kg**. H$_2$SO$_4$: $3.73\cdot98\cdot6=\mathbf{2.2}$ **kg**.

**🔍 Test.** The battery weighs about $15$ kg. Only a part of the lead reacts. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M11](./02-solved-numericals.md#m11) · [A10](./02-solved-numericals.md#a10) · [P15](./03-practice.md#p15) · [P19](./03-practice.md#p19) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [P34](./03-practice.md#p34) · [P40](./03-practice.md#p40)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Electrons fall down a ladder | 1, 2, 3, 4, 9 | Cathode minus anode; Nernst corrects for concentration; $nFE$ is the energy. |
| Ions walk | 5, 6 | Each ion for itself; conductivity weighs weak acids. |
| Count electrons | 7, 8 | $It/F$ moles of electrons, and first ask who goes first. |

### 🏁 The last dive

$\mathrm{Ni|Ni^{2+}(0.10\ M)||Ag^+(0.010\ M)|Ag}$, $1$ L on each side. (a) $E^\circ$ and the reaction? (b) $E$? (c) $\Delta G^\circ$ and $\log K$? (d) The cell gives $0.20$ A for one hour. Change of both rods? (e) Voltage afterwards? (f) What would happen with a platinum wire in the silver solution and a strong source that makes it plus?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Ladder (depth 2).
2. Nernst, $n=2$ (depth 4).
3. $nFE^\circ$ (depth 3).
4. $\dfrac{It}F$ (depth 7).
5. New concentrations, Nernst again.
6. Who goes first? (depth 8).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $0.80+0.25=\mathbf{1.05}$ **V**; $\mathrm{Ni+2Ag^+\to Ni^{2+}+2Ag}$.

**(b)** $Q=\dfrac{0.1}{10^{-4}}=1000$: $1.05-0.0295\cdot3=\mathbf{0.96}$ **V**.

**(c)** $\mathbf{-203}$ **kJ**, $\dfrac{2.10}{0.059}=\mathbf{35.6}$.

**(d)** $\dfrac{720}{96500}=7.46\times10^{-3}$ mol: silver $+\mathbf{0.81}$ **g**, nickel $-\mathbf{0.22}$ **g**.

**(e)** $[\mathrm{Ag^+}]=0.00254$, $[\mathrm{Ni^{2+}}]=0.1037$: $Q=1.6\times10^4$: $\mathbf{0.93}$ **V**.

**(f)** Nitrate does not react: **O$_2$** bubbles, the solution becomes acidic.

**🔍 Does it make sense?** Three quarters of the silver are gone, and the voltage has fallen by only $0.03$ V: the logarithm ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The expedition without a socket](https://namansinghpatel.github.io/JEE-Forge/play/electrochemistry.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Cathode** minus anode, both as reduction potentials?
- **$n$** the same in $E$, $Q$ and $\Delta G$?
- **Solids** left out of $Q$?
- **Seconds** in $It$?
- **Water** in the list of the electrolysis?

</details>

> 🟢 **Tip:** A cell voltage above about $3.5$ V in water, or a negative one for a battery, means: look for the sign.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Reduction potentials only: cathode **minus** anode.
> - [ ] $E^\circ$ is never multiplied.
> - [ ] $Q$: solids are $1$, powers as in the equation.
> - [ ] Empty battery: $E=0$, not $E^\circ$.
> - [ ] $\kappa$ falls, $\Lambda_m$ rises on dilution.
> - [ ] $\Lambda_m$: cm or m? Factor $10^4$.
> - [ ] Anode is $+$ in electrolysis.
> - [ ] $\mathrm{Cl_2}$ from salt water, not $\mathrm{O_2}$.
> - [ ] Half reactions: $nE^\circ$ add.
> - [ ] $\mathrm{Li^+}$ is slow in water.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
