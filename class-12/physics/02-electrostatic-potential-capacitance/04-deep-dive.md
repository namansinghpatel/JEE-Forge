# Electrostatic Potential and Capacitance — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [Mount Volt](https://namansinghpatel.github.io/JEE-Forge/play/potential.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The height of electricity](#1-a-plan-for-every-question)
2. [Field is the steepness](#2-field-map-and-height-map)
3. [Energy of many charges](#3-building-up-a-charged-ball)
4. [Equal heights in metal](#8-earthing-a-common-misunderst)
5. [A store for charge](#4-where-does-the-lost-half-go)
6. [Islands of charge](#5-islands-the-sure-method)
7. [The material answers](#6-the-dielectric-from-inside)
8. [Battery on or off?](#7-why-the-slab-is-pulled-in)
9. [Volts in the sky](#9-potential-in-the-sky)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 🤿 1. The height of electricity

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** fields push charges, and forces are arrows.<br>
**The next question:** adding arrows is hard work. Is there something like height, a simple number at every place?

🎬 The red curve is the height map round a positive charge. The blue charge must be pushed uphill.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The height map of a positive charge">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Potential">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Work against the field is stored: **potential energy** $U$. Zero is far away.

**Step 2.** Divide by the charge: $V=\dfrac Uq$, in volt (joule per coulomb). This is the **potential**, the height of the place.

**Step 3.** Round a point charge: $V=\dfrac{kQ}r$. A mountain for plus, a deep hole for minus.

**Step 4.** Several charges: simply add the **numbers**, with their signs.

**Step 5.** Moving a charge from A to B costs $W=q(V_B-V_A)$. The way does not matter.

**⭐ Result.** $$V=\frac{kQ}r\qquad W=q(V_B-V_A)\qquad1\ \mathrm V=1\ \frac{\mathrm J}{\mathrm C}$$

**📎 Also useful.**

**A plan for every question:**

| Asked | Start with |
|---|---|
| speed, closest approach | $\frac12mv^2+U=$ const |
| work to move or to build | $q\Delta V$, or sum over the pairs |
| charges on shells or plates | potentials equal or zero, sum of charges |
| voltages in a network | islands: sum of the charges stays |
| "slab in", "plates apart" | what is constant, $Q$ or $V$? |
| heat | work of the battery minus change of stored energy |

- Ring, on its axis: $\frac{kQ}{\sqrt{x^2+R^2}}$. Dipole: $\frac{kp\cos\theta}{r^2}$.
- $1$ eV $=1.6\cdot10^{-19}$ J: an electron that falls through $1$ V.

</details>

> 🟡 **Key idea:** Potential is a **number**. If energy solves the question, do not add arrows.

> 🟢 **Tip:** $1$ µC at $1$ m: $9000$ V. At $10$ cm: $90\thinspace000$ V.

> 🔴 **Careful:** $V=0$ and $E=0$ are different things. Between $+q$ and $-q$: $V=0$, but the field is strong.



### ✋ Your turn

How much work brings $2$ µC from far away to $1$ m from a charge of $1$ µC?

<details><summary>💡 Hint</summary>

$q\cdot V$.

</details>

<details><summary>✅ Answer</summary>

$2\cdot10^{-6}\cdot9000=\mathbf{18}$ **mJ**.

</details>

### 🎓 Exam level

$+4$ and $-1$ units are $10$ cm apart. Where on their line is the potential zero?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two places. Here numbers add: no roots.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Between,** $x$ from $-1$: $\dfrac4{10-x}=\dfrac1x$: $x=\mathbf2$ **cm**.

**Outside,** beyond $-1$: $\dfrac4{10+x}=\dfrac1x$: $x=\mathbf{3.3}$ **cm**.

**🔍 Test.** The field is zero at $10$ cm beyond $-1$, a different place. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [M1](./02-solved-numericals.md#m1) · [A9](./02-solved-numericals.md#a9) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P4](./03-practice.md#p4) · [P8](./03-practice.md#p8) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P29](./03-practice.md#p29) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [JM3](./06-iit-jee.md#jm3) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** A hiker reads the steepness from the contour lines. Can we read the field from the heights?

---

<a id="2-field-map-and-height-map"></a>
## 🤿 2. Field is the steepness

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $V$ is a height.<br>
**The next question:** how do you get the field back from the potential?

🎬 Each red circle has the same height. Near the charge they are dense: there it is steep.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Contour lines: dense means steep">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Equipotential lines">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A small step $dr$ along the field: the height falls by $dV=-E\ dr$.

**Step 2.** So $E=-\dfrac{dV}{dr}$: the field is the **steepness**, and it points downhill.

**Step 3.** Plates: even field, $E=\dfrac Vd$. N/C and V/m are the same.

**Step 4.** Lines of equal potential always cross the field lines at a **right angle**. Moving along them costs nothing.

**Step 5.** In three directions: $E_x=-\dfrac{\partial V}{\partial x}$, and so on.

**⭐ Result.** $$E=-\frac{dV}{dr}\qquad E=\frac Vd\qquad V_A-V_B=\int_A^BE\ dr$$

**📎 Also useful.**

| Mountain | Electricity |
|---|---|
| height | potential |
| contour lines | equipotential surfaces |
| steepness | field |
| a ball rolls straight down | $+q$ is pushed along $-\frac{dV}{dr}$ |
| water flows downhill | current (Chapter 3) |

- Two equal charges: two peaks with a **saddle** between. There $E=0$, but the height is not zero.
- In empty space there is no real peak and no real hole (Earnshaw).
- Contour lines are closed curves. Electric field lines never are.

</details>

> 🟡 **Key idea:** Steep: strong field. Flat: no field.

> 🟢 **Tip:** Constant potential in a whole region means: no field there, as in a hollow conductor.

> 🔴 **Careful:** The **value** of $V$ at a point says nothing about the field there. You need to know how it changes.



### ✋ Your turn

$V=3x^2-12x$ (in V and m). Where is the field zero, and how large is it at $x=0$?

<details><summary>💡 Hint</summary>

Derivative, minus.

</details>

<details><summary>✅ Answer</summary>

$E=12-6x$: zero at $\mathbf2$ **m**, at $0$: $\mathbf{12}$ **V/m** to the right.

</details>

### 🎓 Exam level

$V=3x^2y-4z$ in SI units. Find the size of the field at the point $(1,2,1)$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Three derivatives, then Pythagoras.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $E_x=-6xy=-12$, $E_y=-3x^2=-3$, $E_z=+4$.

**Step 2.** $\sqrt{144+9+16}=\mathbf{13}$ **V/m**.

**🔍 Test.** When you differentiate for $x$, the letters $y$ and $z$ stay like numbers. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B12](./02-solved-numericals.md#b12) · [B14](./02-solved-numericals.md#b14) · [M3](./02-solved-numericals.md#m3) · [A14](./02-solved-numericals.md#a14) · [P3](./03-practice.md#p3) · [P5](./03-practice.md#p5) · [P12](./03-practice.md#p12) · [P15](./03-practice.md#p15) · [P16](./03-practice.md#p16) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P38](./03-practice.md#p38) · [JM2](./06-iit-jee.md#jm2)

⬇️ **Why go deeper?** With heights, questions about **speed** become very short.

---

<a id="3-building-up-a-charged-ball"></a>
## 🤿 3. Energy of many charges

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $U=qV$, and energy stays.<br>
**The next question:** Rutherford shot helium nuclei at gold. How near did they come?

🎬 The flying charge comes nearer, gets slower, stops and is thrown back. The sum of both bars stays.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Head-on: speed is paid for height">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Closest approach">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Far away all is energy of motion. At the nearest point all is height: $\dfrac12mv^2=\dfrac{kQq}{r_{min}}$.

**Step 2.** A **pair** has $U=\dfrac{kq_1q_2}r$. Count every pair only **once**. Three charges: three pairs. Four: six.

**Step 3.** This is the work to build the system, and it comes back when they fly apart.

**Step 4.** Both bodies free? Then also momentum: take the reduced mass (Work and Energy, depth 7).

**Step 5.** Charge spread in a ball: bring layer after layer: $U=\dfrac35\dfrac{kQ^2}R$.

**⭐ Result.** $$U=\sum_{\text{pairs}}\frac{kq_iq_j}{r_{ij}}\qquad\frac12mv^2=\frac{kQq}{r_{min}}$$

**📎 Also useful.**

- **The ball in detail:** with the radius $r$ it carries $q=Q\frac{r^3}{R^3}$, the next layer $dq=\frac{3Qr^2}{R^3}dr$: $dU=\frac{kq}rdq=\frac{3kQ^2r^4}{R^6}dr$. Check with the field: outside $\frac{kQ^2}{2R}$, inside $\frac{kQ^2}{10R}$, together $\frac35$.
- With $G$ for $k$ this is the energy that is set free when a star forms from a cloud.
- Dipole in a field: $U=-pE\cos\theta$.
- Useful: $ke^2=1.44$ eV nm.

</details>

> 🟡 **Key idea:** Pairs, each once. Then energy does the rest.

> 🟢 **Tip:** Count in eV: a charge of $2e$ that falls through $1000$ V has $2000$ eV.

> 🔴 **Careful:** A charge in the field of **others**: $U=qV$. A whole system: sum over pairs. Do not add $qV$ for all, that counts each pair twice.



### ✋ Your turn

Three charges of $1$ µC stand at the corners of a triangle with $30$ cm sides. Energy?

<details><summary>💡 Hint</summary>

Three pairs.

</details>

<details><summary>✅ Answer</summary>

Each pair $0.03$ J: $\mathbf{0.09}$ **J**.

</details>

### 🎓 Exam level

A helium nucleus ($+2e$) with $5$ MeV flies straight at a gold nucleus ($+79e$) that stays at rest. How near does it come?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$ke^2=1.44$ eV nm $=1.44$ MeV fm.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $5=\dfrac{2\cdot79\cdot1.44}r$ with $r$ in fm.

**Step 2.** $r=\mathbf{45}$ **fm** $=4.5\cdot10^{-14}$ m.

**🔍 Test.** An atom is $10\thinspace000$ times larger. So Rutherford knew: the charge sits in something tiny. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B13](./02-solved-numericals.md#b13) · [M2](./02-solved-numericals.md#m2) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [A1](./02-solved-numericals.md#a1) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P14](./03-practice.md#p14) · [P17](./03-practice.md#p17) · [P31](./03-practice.md#p31) · [JM4](./06-iit-jee.md#jm4) · [JA1](./06-iit-jee.md#ja1) · [JA9](./06-iit-jee.md#ja9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** In metals charges run by themselves. Where do they stop, if potential is a height?

---

<a id="8-earthing-a-common-misunderst"></a>
## 🤿 4. Equal heights in metal

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** charges run downhill until nothing pushes them.<br>
**The next question:** two charged metal balls are joined by a wire. Who gives, who takes?

🎬 Water runs until both levels are equal. The wide vessel holds more.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Charge flows until the heights are equal">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Joined conductors and earthing">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In a metal nothing pushes any more when the **potential** is the same everywhere.

**Step 2.** Ball: $V=\dfrac{kQ}R$, on it and everywhere **inside** it. Not zero inside!

**Step 3.** Joined balls: $\dfrac{kQ_1}{R_1}=\dfrac{kQ_2}{R_2}$. So charge $\propto$ radius.

**Step 4.** Charge density $\sigma\propto\dfrac QR^{}\cdot\dfrac1R$: dense on the **small** one. So points make sparks.

**Step 5.** **Earthing** means only: $V=0$. The body takes from the earth whatever it needs for that.

**⭐ Result.** joined: $V_1=V_2\qquad$ earthed: $V=0$, **not** $Q=0$

**📎 Also useful.**

| Case | Charge after earthing |
|---|---|
| single body, nothing near | $0$ |
| ball ($R$), $+q$ at the distance $d$ from its centre | $-q\frac Rd$ |
| outer shell around a charge $q$ | $-q$ (outer surface empty) |
| inner shell ($a$) in a shell ($b$, $Q$) | $-Q\frac ab$ |

- Shells inside each other: at each place add $\frac{kQ}r$ for shells you are **outside** of, and $\frac{kQ}R$ for shells you are **inside** of.
- Inner and outer shell joined: all charge goes to the outer one.

</details>

> 🟡 **Key idea:** Write one line "potential = …" for every conductor. That is the whole method.

> 🟢 **Tip:** $n$ equal drops join: $Q\to nQ$, $R\to n^{1/3}R$, so $V\to n^{2/3}V$.

> 🔴 **Careful:** Always write $V=0$ with **all** charges. Never simply "the charge has gone".



### ✋ Your turn

Balls with $R$ and $2R$ are joined by a wire. Ratio of the charges? And of the charge densities?

<details><summary>💡 Hint</summary>

Equal height.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{1:2}$ and $\mathbf{2:1}$.

</details>

### 🎓 Exam level

A metal shell of $10$ cm radius sits in the middle of a shell of $20$ cm that carries $+6$ µC. The inner shell is connected to earth. Which charge does it get?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Potential of the inner shell: its own part plus the part of the outer one.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $V=\dfrac{kq}{10}+\dfrac{k\cdot6}{20}=0$.

**Step 2.** $q=\mathbf{-3}$ **µC**.

**🔍 Test.** Without earthing it would be at the height of the outer shell. Minus is needed to pull it down to zero. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [A2](./02-solved-numericals.md#a2) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [P13](./03-practice.md#p13) · [P22](./03-practice.md#p22) · [P25](./03-practice.md#p25) · [P36](./03-practice.md#p36) · [P39](./03-practice.md#p39) · [P43](./03-practice.md#p43) · [JM1](./06-iit-jee.md#jm1) · [JM5](./06-iit-jee.md#jm5) · [JA2](./06-iit-jee.md#ja2) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Two metals near each other can hold very much charge. That is a store for electricity.

---

<a id="4-where-does-the-lost-half-go"></a>
## 🤿 5. A store for charge

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** plates: $E=\frac\sigma{\varepsilon_0}$ and $V=Ed$.<br>
**The next question:** how much charge goes on two plates, and how much energy is stored?

🎬 The plates fill up. Each new charge has to climb a bit higher.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Charging: the work is a triangle">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Capacitor">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** More voltage, more charge: $Q=CV$. $C$ is the **capacitance**, in farad.

**Step 2.** Plates: $V=\dfrac\sigma{\varepsilon_0}d=\dfrac{Qd}{\varepsilon_0A}$, so $C=\dfrac{\varepsilon_0A}d$. Large and near.

**Step 3.** The first charge climbs nothing, the last one climbs $V$. On average $\dfrac V2$: $U=\dfrac12QV$.

**Step 4.** The energy sits in the **field**: $\dfrac12\varepsilon_0E^2$ per cubic metre.

**Step 5.** The battery gave $QV$. The **other half** has become heat in the wires, however thick they are.

**⭐ Result.** $$C=\frac{\varepsilon_0A}d\qquad U=\frac12QV=\frac12CV^2=\frac{Q^2}{2C}$$

**📎 Also useful.**

- Ball alone: $C=4\pi\varepsilon_0R$. The Earth: only $0.7$ mF.
- **Why always half?** $\int I^2R\ dt=\frac12CV^2$ for every $R$: small $R$ means short and strong current, large $R$ long and weak.
- **Less loss** by charging in steps: in $n$ equal steps only $\frac{CV^2}{2n}$.
- Like water that falls from a high tank into a low one: half is lost by splashing. Lifting it step by step loses less.

</details>

> 🟡 **Key idea:** Battery: $QV$. Stored: half of it.

> 🟢 **Tip:** $\frac12CV^2$ if $V$ is fixed, $\frac{Q^2}{2C}$ if $Q$ is fixed. Choose the one with the constant letter.

> 🔴 **Careful:** A capacitor as a whole is neutral: $+Q$ and $-Q$. "Its charge" means one plate.



### ✋ Your turn

$2$ µF at $100$ V. Charge and energy?

<details><summary>💡 Hint</summary>

$CV$ and $\frac12CV^2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{200}$ **µC**, $\mathbf{10}$ **mJ**.

</details>

### 🎓 Exam level

$10$ µF is charged to $100$ V, once directly, and once in two steps, first $50$ V, then $100$ V. Compare the heat.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Heat $=$ work of the battery $-$ change of the stored energy.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Directly:** battery $100$ mJ, stored $50$, heat $\mathbf{50}$ **mJ**.

**Two steps:** first $25$ mJ given, $12.5$ stored. Second: $500$ µC at $100$ V $=50$ mJ given, stored rises from $12.5$ to $50$. Heat $12.5+12.5=\mathbf{25}$ **mJ**.

**🔍 Test.** $\frac{CV^2}{2n}$ with $n=2$. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [B15](./02-solved-numericals.md#b15) · [M15](./02-solved-numericals.md#m15) · [A15](./02-solved-numericals.md#a15) · [P9](./03-practice.md#p9) · [P24](./03-practice.md#p24) · [P27](./03-practice.md#p27) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** One store is fine. What happens with many, in all kinds of circuits?

---

<a id="5-islands-the-sure-method"></a>
## 🤿 6. Islands of charge

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $Q=CV$.<br>
**The next question:** how do several capacitors share voltage and charge?

<img src="./assets/deep/depth6.webp" width="600" alt="6. Capacitors in a row and side by side">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Side by side:** the same voltage. The charges add: $C=C_1+C_2$.

**Step 2.** **In a row:** the same charge (the middle part was neutral). The voltages add: $\dfrac1C=\dfrac1{C_1}+\dfrac1{C_2}$.

**Step 3.** So in a row the **small** one takes the **large** voltage.

**Step 4.** Any other net: look for **islands**, pieces of metal that touch only capacitor plates. Their total charge cannot change.

**Step 5.** Write the unknown height $x$ of the island, add all $C(x-V)$, and set the sum to the charge it had before.

**⭐ Result.** island: $\sum C_i(x-V_i)=$ charge before (often $0$)

**📎 Also useful.**

- Two charged capacitors joined: $V=\frac{C_1V_1\pm C_2V_2}{C_1+C_2}$ (minus if joined the wrong way round). Lost: $\frac12\frac{C_1C_2}{C_1+C_2}(V_1\mp V_2)^2$.
- Bridge in balance: $\frac{C_1}{C_2}=\frac{C_3}{C_4}$, then the middle one is empty.
- Endless ladder: one step more changes nothing, $C=f(C)$.
- Several plates: each gap is a capacitor. Write the heights on the plates.

</details>

> 🟡 **Key idea:** The island method always works, also when bridge, symmetry and rows fail.

> 🟢 **Tip:** Two in a row: $\frac{C_1C_2}{C_1+C_2}$. $n$ equal ones: $\frac Cn$.

> 🔴 **Careful:** "The same charge in a row" is true only if the middle island was **neutral** before.



### ✋ Your turn

$3$ µF and $6$ µF in a row at $90$ V. Voltages?

<details><summary>💡 Hint</summary>

Same charge: $V\propto\frac1C$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{60}$ **V** and $\mathbf{30}$ **V**.

</details>

### 🎓 Exam level

$2$, $3$ and $5$ µF meet at one point P. Their other ends are held at $10$, $20$ and $0$ V. All were empty before. Find the potential of P and the charges.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

P is an island with the charge $0$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $2(x-10)+3(x-20)+5(x-0)=0$.

**Step 2.** $10x=80$: $x=\mathbf8$ **V**.

**Step 3.** Charges of the plates at P: $-4$, $-36$, $+40$ µC.

**🔍 Test.** Sum $0$. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [M13](./02-solved-numericals.md#m13) · [A3](./02-solved-numericals.md#a3) · [A5](./02-solved-numericals.md#a5) · [A8](./02-solved-numericals.md#a8) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P26](./03-practice.md#p26) · [P35](./03-practice.md#p35) · [P37](./03-practice.md#p37) · [P42](./03-practice.md#p42) · [JM6](./06-iit-jee.md#jm6) · [JA4](./06-iit-jee.md#ja4) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Real capacitors are filled with paper, oil or plastic. What does that do?

---

<a id="6-the-dielectric-from-inside"></a>
## 🤿 7. The material answers

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** dipoles turn into the field.<br>
**The next question:** an insulator has no free charges. Why does it make a capacitor better?

🎬 The small dipoles turn. Their own field points against the field of the plates.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: The material answers with a field against it">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Dielectric">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In the field the molecules turn or stretch a little: each becomes a dipole **along** the field.

**Step 2.** Inside they cancel. Only at the two surfaces a thin layer of charge is left, $\pm\sigma_i$.

**Step 3.** It makes a field **against** the first one: $E=E_0-E_i=\dfrac{E_0}K$.

**Step 4.** Weaker field, less voltage for the same charge: $C=KC_0$.

**Step 5.** From $E_0-E_i=\dfrac{E_0}K$ follows $\sigma_i=\sigma\left(1-\dfrac1K\right)$.

**⭐ Result.** $$E=\frac{E_0}K\qquad C=\frac{K\varepsilon_0A}d\qquad\sigma_i=\sigma\left(1-\frac1K\right)$$

**📎 Also useful.**

| Material | $K$ |
|---|---|
| air | $1.0006$ |
| paper | $3$ to $4$ |
| glass, mica | $5$ to $8$ |
| water | $80$ |
| metal (at rest) | like $\infty$ |

- Slab of the thickness $t$: $C=\frac{\varepsilon_0A}{d-t+t/K}$. Filled beside each other: add both halves.
- Gauss with a material: count only the free charge, but write $K$: $\oint K\vec E\cdot d\vec A=\frac{q_{free}}{\varepsilon_0}$.
- Too strong a field tears the electrons out: **breakdown**. Air: about $3\cdot10^6$ V/m. That is a spark.

</details>

> 🟡 **Key idea:** A slab of thickness $t$ acts like an air gap of only $\frac tK$.

> 🟢 **Tip:** Metal plate: $K=\infty$, its thickness simply disappears from the gap. Where it stands does not matter.

> 🔴 **Careful:** Layers one behind the other: in a row. Pieces beside each other: side by side.



### ✋ Your turn

Half of the thickness of a capacitor is filled with $K=3$. New capacitance?

<details><summary>💡 Hint</summary>

Gap $\frac d2+\frac d6$.

</details>

<details><summary>✅ Answer</summary>

$\frac23d$: $\mathbf{1.5\ C_0}$.

</details>

### 🎓 Exam level

A capacitor is charged to $120$ V and taken off the battery. A slab with $K=4$ fills the gap completely. Find voltage, field, and the part of the plate charge that appears on the slab.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Which letter stays?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $Q$ stays, $C$ is $4$ times as large: $V=\mathbf{30}$ **V**.

**Step 2.** The field also falls to $\mathbf{\dfrac14}$.

**Step 3.** $\dfrac{\sigma_i}\sigma=1-\dfrac14=\mathbf{\dfrac34}$.

**🔍 Test.** $1-\frac34=\frac14$ of the field is left. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [M10](./02-solved-numericals.md#m10) · [M12](./02-solved-numericals.md#m12) · [P28](./03-practice.md#p28) · [P40](./03-practice.md#p40) · [P41](./03-practice.md#p41) · [P44](./03-practice.md#p44) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JM10](./06-iit-jee.md#jm10) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** In the last question energy was lost. Who got it? Something must have **pulled** the slab.

---

<a id="7-why-the-slab-is-pulled-in"></a>
## 🤿 8. Battery on or off?

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $U=\frac{Q^2}{2C}=\frac12CV^2$.<br>
**The next question:** the slab goes in. Does the stored energy rise or fall?

🎬 The slab is pulled in, shoots through and comes back on the other side.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The slab is pulled in, and swings">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Slab between the plates">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Battery off:** $Q$ stays. $U=\dfrac{Q^2}{2C}$: $C$ grows, $U$ **falls**. Nature goes there: the slab is pulled in.

**Step 2.** **Battery on:** $V$ stays. $U=\dfrac12CV^2$ **grows**! But the battery gives twice as much, $V^2\Delta C$. The other half pulls the slab.

**Step 3.** Where does the pull come from? At the **edge** the field is curved and draws the shifted charges into the gap.

**Step 4.** **Pulling the plates apart:** $C$ falls. Battery off: $U$ grows, by your work.

**Step 5.** Force between the plates: one plate stands in the field of the **other** only: $F=Q\cdot\dfrac\sigma{2\varepsilon_0}$.

**⭐ Result.** $$F_{\text{plates}}=\frac{\sigma^2A}{2\varepsilon_0}=\frac{Q^2}{2\varepsilon_0A}\qquad F_{\text{slab}}=\frac{\varepsilon_0(K-1)bV^2}{2d}$$

**📎 Also useful.**

| Slab goes in | Battery off | Battery on |
|---|---|---|
| $Q$ | same | $\times K$ |
| $V$ | $\div K$ | same |
| $E$ | $\div K$ | same |
| $U$ | $\div K$ | $\times K$ |

- Without friction the slab swings to and fro, but **not** harmonically: the pull is constant, like a ball that bounces.

</details>

> 🟡 **Key idea:** First question always: is the battery still connected? So: $V$ or $Q$ constant.

> 🟢 **Tip:** Write the table above yourself: start with the constant letter, then $C$, then the rest.

> 🔴 **Careful:** Force between plates: half of $QE$. A charge does not feel its own field.



### ✋ Your turn

Battery off, a slab with $K=2$ goes in. What happens to $V$ and $U$?

<details><summary>💡 Hint</summary>

$Q$ stays.

</details>

<details><summary>✅ Answer</summary>

Both become **half**.

</details>

### 🎓 Exam level

Two plates of $100\ \mathrm{cm^2}$ stand $1$ mm apart at $1000$ V. With which force do they pull each other?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\sigma=\varepsilon_0\frac Vd$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $F=\dfrac{\varepsilon_0AV^2}{2d^2}$.

**Step 2.** $=\dfrac{8.85\cdot10^{-12}\cdot10^{-2}\cdot10^6}{2\cdot10^{-6}}=\mathbf{0.044}$ **N**.

**🔍 Test.** The weight of $4$ g. With such a balance one can measure a volt. Right.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11) · [M14](./02-solved-numericals.md#m14) · [A4](./02-solved-numericals.md#a4) · [A10](./02-solved-numericals.md#a10) · [A13](./02-solved-numericals.md#a13) · [P23](./03-practice.md#p23) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** Plates, gaps, heights. Look up: the largest capacitor of all hangs over your head.

---

<a id="9-potential-in-the-sky"></a>
## 🤿 9. Volts in the sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** protons repel each other, $U=\frac{ke^2}r$.<br>
**The next question:** the Sun burns by joining protons. But how do they come together?

🎬 The proton is far too slow to climb the wall. Very rarely it appears behind it all the same.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Fusion in the Sun: through the wall">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Fusion through the wall">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Two protons must come as near as $10^{-15}$ m. There the wall is about $1$ million eV high.

**Step 2.** At $15$ million degrees they have only about $2000$ eV. By classical physics the Sun would be dark!

**Step 3.** **Quantum physics:** a particle is also a wave, and a wave leaks a little through a wall.

**Step 4.** That happens so rarely that a proton waits billions of years on average.

**Step 5.** That is why the Sun burns slowly, for ten billion years, and not in one bang.

**⭐ Result.** wall about $10^6$ eV, protons about $2\cdot10^3$ eV: only tunnelling helps

**📎 Also useful.**

- **Storm cloud and ground:** some $\mathrm{km^2}$ of plates, about $1$ km apart, up to $10^8$ V. One flash carries about $5$ to $20$ C.
- **The upper air** is $300\thinspace000$ V above the ground in fair weather. All thunderstorms together are the battery.
- **The Sun is charged:** electrons are light and quick, some escape. The rest is held back when the Sun has about $+77$ C. Its surface then has nearly $+1000$ V.
- **Satellites** fly through hot plasma and can charge up to thousands of volts. So their whole surface is made conducting.

</details>

> 🟡 **Key idea:** Height in eV against energy in eV: that is how physicists think about atoms, nuclei and stars.

> 🟢 **Tip:** $k_BT$: at $300$ K $\frac1{40}$ eV, at $10^7$ K about $1000$ eV.

> 🔵 **Note:** Tunnelling also runs flash memories: in every phone electrons are sent through a wall.



### ✋ Your turn

How much energy has a flash with $10$ C and $10^8$ V?

<details><summary>💡 Hint</summary>

$QV$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{10^9}$ **J**, at most. About as much as $30$ litres of petrol.

</details>

### 🎓 Exam level

The Sun has about $+77$ C. Find the potential of its surface ($R=7\cdot10^8$ m). What does this height do to electrons and protons that want to leave?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\frac{kQ}R$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $V=\dfrac{9\cdot10^9\cdot77}{7\cdot10^8}=\mathbf{990}$ **V**.

**Step 2.** An electron must pay $990$ eV more, a proton **gets** $990$ eV. So electrons are held back, protons helped, and equally many leave.

**🔍 Test.** $77$ C for a whole star: a few flashes. Charge is hard to collect. Right.

</details>

🎯 **More of this kind:** [P30](./03-practice.md#p30) · [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Height | 1, 2, 3, 9 | One number at every place: its steepness is the field, and energy does the rest. |
| Equal heights | 4, 6 | In metals charge runs until the potential is equal, and islands keep their charge. |
| The store | 5, 7, 8 | Charge, voltage, energy: ask what is constant. |

### 🏁 The last dive

A capacitor of $4$ µF is charged to $30$ V and taken off the battery. Then a slab with $K=2$ is pushed in completely. After that it is joined with an empty capacitor of $4$ µF. Find charge, voltage and energy after each step. Where did the energy go?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Charge stays from now on (depths 5, 8).
2. Slab: $C$ doubles (depth 7).
3. Joined: side by side, one common voltage (depth 6).
4. Energies with $\frac{Q^2}{2C}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Start (depth 5).** $Q=120$ µC, $U=\mathbf{1800}$ **µJ**.

**Slab (depths 7, 8).** $C=8$ µF, $V=\mathbf{15}$ **V**, $U=\dfrac{120^2}{2\cdot8}=\mathbf{900}$ **µJ**. The missing $900$ µJ have pulled the slab: work on your hand.

**Joined (depth 6).** $C=12$ µF, $V=\mathbf{10}$ **V**: $80$ µC and $40$ µC. $U=\dfrac{120^2}{24}=\mathbf{600}$ **µJ**. The missing $300$ µJ are heat in the wire.

**🔍 Does it make sense?** $Q$ is $120$ µC all the time, and the energy falls in every step. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [Mount Volt](https://namansinghpatel.github.io/JEE-Forge/play/potential.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Signs.** $V$ of a minus charge is negative. Add numbers, no directions.
- **Sum of charges** in an island before and after.
- **In a row:** total smaller than the smallest. **Side by side:** larger than the largest.
- **Energy.** After joining two capacitors there is always **less** than before (or equal).
- **Limits.** $K=1$ must give back the empty capacitor.

</details>

> 🟢 **Tip:** Work in µF and V: then charges come in µC and energies in µJ. No powers of ten needed.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Potential:** signs, no directions.
> - [ ] **$V=0$ and $E=0$** are different things.
> - [ ] **Energy:** every pair only once.
> - [ ] **Both bodies free:** momentum as well.
> - [ ] **Inside a metal ball:** $V=\frac{kQ}R$, not $0$.
> - [ ] **Earthed:** $V=0$, not $Q=0$.
> - [ ] **In a row:** the small capacitor gets the large voltage.
> - [ ] **Battery on or off?** Decide first.
> - [ ] **Battery** gives $QV$, not $\frac12QV$.
> - [ ] **Force between the plates:** $\frac{\sigma^2}{2\varepsilon_0}A$, half of $QE$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
