# Semiconductor Electronics — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> Si: gap $1.1$ eV, $n_i=1.5\times10^{16}\ \mathrm{m^{-3}}$, diode $0.7$ V. Ge: $0.7$ eV, diode $0.3$ V. $hc=1240$ eV nm.

> 🎮 **Play the chapter:** [The city of little gates](https://namansinghpatel.github.io/JEE-Forge/play/semiconductors.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Better when hot](#1-why-does-a-semiconductor-get)
2. [The empty seat](#2-what-is-a-hole-really)
3. [One in a million](#3-is-n-type-negative)
4. [The border](#4-can-we-measure-v-of-the-barr)
5. [The one-way street](#diode)
6. [From to-and-fro to one way](#rectifier)
7. [The overflow pipe](#zener)
8. [Light out, light in](#5-why-is-a-photodiode-used-in)
9. [Thinking with switches](#gates)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-why-does-a-semiconductor-get"></a>
## 🤿 1. Better when hot

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** current needs free charges.<br>
**The next question:** why does a hot metal conduct worse, but a hot semiconductor better?

🎬 It gets hot and cold again. Only in the middle electrons jump over the gap.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Cold and hot">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Energy bands">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In a crystal the levels of all atoms melt into **bands**. Full valence band below, conduction band above, a **gap** between them.

**Step 2.** Metal: bands overlap. Insulator: gap over $3$ eV. Semiconductor: about $1$ eV (Si $1.1$, Ge $0.7$).

**Step 3.** Metal: the number of electrons is fixed; heat only makes them bump more often.

**Step 4.** Semiconductor: heat **makes** new carriers, many times more; the extra bumping does not matter.

**Step 5.** $n_i\propto T^{3/2}e^{-E_g/2kT}$. Light can lift, too: $\lambda\le\dfrac{1240}{E_g}$.

**⭐ Result.** $n_i\propto e^{-E_g/2kT},\qquad\lambda_{\max}=\dfrac{1240}{E_g}$ nm

**📎 Also useful.**

- At $0$ K a semiconductor is an insulator.
- A thermistor uses it: temperature in, resistance out.
- In germanium the gap is smaller: more carriers, but it gets too leaky when warm. So chips are made of silicon.

</details>

> 🟡 **Key idea:** Conductivity = number of carriers $\times$ how easily they move.

> 🟢 **Tip:** Light test: photon larger than the gap? Then the crystal swallows it.

> 🔴 **Careful:** Hot semiconductor: resistance **falls**.



### ✋ Your turn

Longest wave that silicon ($1.1$ eV) can detect?

<details><summary>💡 Hint</summary>

$1240\div$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{1127}$ **nm**, infrared.

</details>

### 🎓 Exam level

By which factor does $e^{-E_g/2kT}$ of silicon grow from $300$ K to $400$ K? ($k=8.62\times10^{-5}$ eV/K)

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Difference in the exponent.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{1.1}{2\cdot8.62\times10^{-5}}\left(\dfrac1{300}-\dfrac1{400}\right)=6380\cdot8.33\times10^{-4}=5.3$: $e^{5.3}=\mathbf{200}$.

**🔍 Test.** A metal changes only by about $30\ \%$, in the other direction. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B15](./02-solved-numericals.md#b15) · [M3](./02-solved-numericals.md#m3) · [A12](./02-solved-numericals.md#a12) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P39](./03-practice.md#p39) · [JM1](./06-iit-jee.md#jm1)

⬇️ **Why go deeper?** An electron is lifted. What about the gap it leaves behind?

---

<a id="2-what-is-a-hole-really"></a>
## 🤿 2. The empty seat

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** pairs: one electron up, one gap below.<br>
**The next question:** how can nothing carry a current?

🎬 The people hop to the left, one after the other. The empty seat walks to the right.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: The empty seat">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Hole motion">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A **hole** is a missing electron in a bond. The neighbour's electron hops in, so the gap appears at the neighbour.

**Step 2.** The empty seat in a full cinema row moves one way while the people move the other way.

**Step 3.** So a hole acts like a **plus** charge that moves freely.

**Step 4.** Pure crystal: $n_e=n_h=n_i$.

**Step 5.** Both carry: $\sigma=e(n_e\mu_e+n_h\mu_h)$. Electrons are faster, $\mu_e\approx2$ to $3\thinspace\mu_h$.

**⭐ Result.** $\sigma=e(n_e\mu_e+n_h\mu_h),\qquad\rho=\dfrac1\sigma$

**📎 Also useful.**

- In a field, holes go with $\vec E$, electrons against it. Both currents **add**.
- Smallest conductivity: not at the pure crystal, but at $n_h=n_i\sqrt{\mu_e/\mu_h}$.

</details>

> 🟡 **Key idea:** Hole = missing electron = plus charge that walks.

> 🔴 **Careful:** In the wires outside only electrons move.



### ✋ Your turn

Pure germanium: $n_i=2.5\times10^{19}\ \mathrm{m^{-3}}$, $\mu_e=0.39$, $\mu_h=0.19$. $\sigma$?

<details><summary>💡 Hint</summary>

$en_i(\mu_e+\mu_h)$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{2.3}$ **S/m**, $\rho=0.43\ \Omega$m.

</details>

### 🎓 Exam level

A bar of this germanium ($1$ cm long, $1\ \mathrm{mm^2}$) lies on $2$ V. (a) Current? (b) Share of the electrons?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$R=\dfrac{\rho l}A$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $R=\dfrac{0.43\cdot0.01}{10^{-6}}=4300\ \Omega$: $\mathbf{0.46}$ **mA**.

**(b)** $\dfrac{0.39}{0.58}=\mathbf{67\ \%}$.

**🔍 Test.** Equal numbers, but electrons are twice as fast: two thirds. Right.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6) · [P7](./03-practice.md#p7) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [A13](./02-solved-numericals.md#a13)

⬇️ **Why go deeper?** So few carriers! Can you help with a pinch of something else?

---

<a id="3-is-n-type-negative"></a>
## 🤿 3. One in a million

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** silicon has four bonds.<br>
**The next question:** what does one foreign atom among a million do?

🎬 Left: the extra electron roams. Right: the gap roams from bond to bond.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: One foreign atom">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Doping">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **n-type:** atoms with $5$ outer electrons (P, As, Sb): one is left over. **Donor**.

**Step 2.** **p-type:** atoms with $3$ (B, Al, Ga, In): one is missing: a hole. **Acceptor**.

**Step 3.** At room temperature nearly all of them help: $n_e\approx N_D$ or $n_h\approx N_A$.

**Step 4.** **Mass action:** $n_en_h=n_i^2$: more of one kind means fewer of the other.

**Step 5.** Is n-type negative? **No.** The fifth electron of phosphorus came together with one more proton. The crystal is neutral.

**⭐ Result.** $n_e\thinspace n_h=n_i^2$

**📎 Also useful.**

- Both kinds of atoms: $n_e=N_D-N_A$ (if this is much larger than $n_i$).
- Donor level: about $0.05$ eV below the conduction band, acceptor level as much above the valence band.
- Majority and minority carriers.

</details>

> 🟡 **Key idea:** A pinch of phosphorus beats all the heat: a million times more electrons.

> 🟢 **Tip:** $1$ ppm in silicon: $5\times10^{28}\cdot10^{-6}=5\times10^{22}\ \mathrm{m^{-3}}$.

> 🔴 **Careful:** $n_h=\dfrac{n_i^2}{n_e}$, not $n_i$.



### ✋ Your turn

Silicon with $5\times10^{22}\ \mathrm{m^{-3}}$ arsenic. Number of holes?

<details><summary>💡 Hint</summary>

$\dfrac{(1.5\times10^{16})^2}{5\times10^{22}}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{4.5\times10^9\ m^{-3}}$.

</details>

### 🎓 Exam level

The same silicon ($\mu_e=0.135$, $\mu_h=0.048$ SI). Conductivity before and after the doping?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Before both, after only electrons.

</details>

<details><summary>✅ <b>Solution</b></summary>

Before: $1.6\times10^{-19}\cdot1.5\times10^{16}\cdot0.183=\mathbf{4.4\times10^{-4}}$ **S/m**.

After: $1.6\times10^{-19}\cdot5\times10^{22}\cdot0.135=\mathbf{1080}$ **S/m**.

**🔍 Test.** $2.5$ million times more by one atom in a million. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [M2](./02-solved-numericals.md#m2) · [P1](./03-practice.md#p1) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [JM4](./06-iit-jee.md#jm4)

⬇️ **Why go deeper?** Put a p and an n piece together. What happens at the border?

---

<a id="4-can-we-measure-v-of-the-barr"></a>
## 🤿 4. The border

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** many holes in p, many electrons in n.<br>
**The next question:** what stops them from mixing completely?

🎬 The layer without carriers gets thinner and thicker. Above it the field.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: The border">

<img src="./assets/deep/depth4.webp" width="600" alt="4. p-n junction">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Electrons wander into p, holes into n. They meet and vanish.

**Step 2.** Left behind: bare ions, minus in p, plus in n: the **depletion layer**, below $1\ \mathrm{\mu m}$.

**Step 3.** Its field points from n to p and stops the wandering: a **wall** of $0.7$ V (Si) or $0.3$ V (Ge).

**Step 4.** **Forward** (plus at p): the wall gets lower, the layer thinner: current. **Reverse:** higher, thicker: only a tiny drift current.

**Step 5.** The layer reaches farther into the side with **less** doping: $N_Ax_p=N_Dx_n$.

**⭐ Result.** field in the layer: from n to p

**📎 Also useful.**

**Can we measure $0.7$ V of the barrier with a voltmeter?** No. At the metal contacts other small steps appear; around the whole circle they add up to $0$. Otherwise a diode would be a battery for nothing.

- Without a battery: diffusion current = drift current, in total zero.
- The layer is a small capacitor; its width is set by the voltage: radio tuning.

</details>

> 🟡 **Key idea:** Diffusion pushes to mix, the field of the bare ions pulls back.

> 🟢 **Tip:** Field strength: $\dfrac{0.7\text{ V}}{0.5\ \mathrm{\mu m}}=1.4\times10^6$ V/m.

> 🔴 **Careful:** The ions in the layer do not move. They carry no current.



### ✋ Your turn

Wall $0.4$ V, layer $0.4\ \mathrm{\mu m}$. Field?

<details><summary>💡 Hint</summary>

$\dfrac Vd$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{10^6}$ **V/m**.

</details>

### 🎓 Exam level

An electron with $4\times10^5$ m/s runs from n towards p against a wall of $0.3$ V. Does it get through, and with which speed?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Energy.

</details>

<details><summary>✅ <b>Solution</b></summary>

$K=\dfrac12\cdot9.1\times10^{-31}\cdot1.6\times10^{11}=7.3\times10^{-20}$ J $=0.455$ eV. Left: $0.155$ eV: **yes**, with $\mathbf{2.3\times10^5}$ **m/s**.

**🔍 Test.** With $0.7$ V it would turn back. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P40](./03-practice.md#p40) · [JM2](./06-iit-jee.md#jm2) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** A border with a door that opens only one way: the diode.

---

<a id="diode"></a>
## 🤿 5. The one-way street

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** forward and reverse.<br>
**The next question:** how do you calculate a circuit with diodes?

🎬 The green point runs along the curve: nothing, then at $0.7$ V steeply up; backward nothing until the breakdown.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: The one-way street">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Diode characteristic">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Forward below $0.7$ V: nearly nothing. Above: steeply up.

**Step 2.** Model: **forward** = a battery of $0.7$ V against the current. **Reverse** = open switch.

**Step 3.** **Test:** think the diode away. Is p at least $0.7$ V higher than n? Then it conducts.

**Step 4.** Then calculate with the model: $I=\dfrac{V-0.7}R$.

**Step 5.** Dynamic resistance $r=\dfrac{\Delta V}{\Delta I}$: the slope at one point.

**⭐ Result.** $I=\dfrac{V-0.7}R$

**📎 Also useful.**

- Two diodes side by side: the one with the smaller voltage (Ge) wins, the other stays shut.
- Back to back in a row: nothing flows.
- The arrow of the symbol shows the way of the current.
- "Ideal diode": $0$ V. Read the question.

</details>

> 🟡 **Key idea:** Guess (open or shut), calculate, check the guess.

> 🟢 **Tip:** More diodes: begin with the one that has the largest voltage.

> 🔴 **Careful:** A conducting diode keeps about $0.7$ V, whatever the current is.



### ✋ Your turn

$5$ V, a silicon diode forward and $1\ \mathrm{k\Omega}$. Current?

<details><summary>💡 Hint</summary>

$5-0.7$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{4.3}$ **mA**.

</details>

### 🎓 Exam level

A germanium ($0.3$ V) and a silicon diode ($0.7$ V) side by side, both forward, with $2\ \mathrm{k\Omega}$ in a row on $12$ V. Current? And if the germanium diode is turned round?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Who opens first?

</details>

<details><summary>✅ <b>Solution</b></summary>

Ge opens, voltage stays $0.3$ V: $\dfrac{11.7}{2000}=\mathbf{5.85}$ **mA**, all through Ge.

Turned round: only Si: $\dfrac{11.3}{2000}=\mathbf{5.65}$ **mA**.

**🔍 Test.** Silicon needs $0.7$ V, it gets only $0.3$. So it stays shut. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [B13](./02-solved-numericals.md#b13) · [M1](./02-solved-numericals.md#m1) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A5](./02-solved-numericals.md#a5) · [A9](./02-solved-numericals.md#a9) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P37](./03-practice.md#p37) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6) · [JM7](./06-iit-jee.md#jm7)

⬇️ **Why go deeper?** The socket gives to-and-fro. Your phone wants one direction.

---

<a id="rectifier"></a>
## 🤿 6. From to-and-fro to one way

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** a diode lets only one direction through.<br>
**The next question:** how does a charger make direct current?

🎬 Above the mains, in the middle both halves upright, below smoothed by a capacitor.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: From to-and-fro to one way">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Rectifier">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** One diode: only the upper halves. Mean $\dfrac{V_0}\pi$, hum with $50$ Hz.

**Step 2.** Four diodes (**bridge**): both halves. Mean $\dfrac{2V_0}\pi$, hum with $100$ Hz.

**Step 3.** In the bridge the current always passes **two** diodes: $1.4$ V lost.

**Step 4.** A **capacitor** is filled at the peak and empties slowly in between: nearly smooth, close to the peak.

**Step 5.** Smooth if $RC\gg$ time between two peaks.

**⭐ Result.** mean: $\dfrac{V_0}\pi$ or $\dfrac{2V_0}\pi$

**📎 Also useful.**

- rms: half wave $\dfrac{V_0}2$, full wave $\dfrac{V_0}{\sqrt2}$.
- Two diodes and a centre tap do the same with a transformer.
- Voltage that the shut diode must stand: $V_0$ (bridge), $2V_0$ (centre tap or one diode with capacitor).

</details>

> 🟡 **Key idea:** Diodes turn the lower half up, the capacitor fills the valleys.

> 🟢 **Tip:** Largest ripple $\approx\dfrac I{fC}$ with $f=100$ Hz for the bridge.

> 🔴 **Careful:** Peak $=\sqrt2\times$ the number on the transformer.



### ✋ Your turn

Transformer $12$ V (rms), silicon bridge, capacitor. Voltage at the output?

<details><summary>💡 Hint</summary>

Peak minus two diodes.

</details>

<details><summary>✅ Answer</summary>

$17.0-1.4=\mathbf{15.6}$ **V**.

</details>

### 🎓 Exam level

The load takes $0.1$ A from this supply. The voltage may fall by $1$ V at most between two peaks. Which capacitor?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$C=\dfrac{It}{\Delta V}$ with $t=10$ ms.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{0.1\cdot0.01}1=10^{-3}$ F $=\mathbf{1000\ \mu F}$.

**🔍 Test.** One diode instead of four: $20$ ms, twice the capacitor. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B14](./02-solved-numericals.md#b14) · [M12](./02-solved-numericals.md#m12) · [M14](./02-solved-numericals.md#m14) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P38](./03-practice.md#p38)

⬇️ **Why go deeper?** The output still wobbles when the mains wobble. Who holds it still?

---

<a id="zener"></a>
## 🤿 7. The overflow pipe

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** breakdown in reverse.<br>
**The next question:** can a diode that breaks down be useful?

🎬 The input goes up and down. The output stays: the Zener diode takes all the ups and downs.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: The overflow pipe">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Zener diode">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Strongly doped diode, **reverse**: at $V_Z$ the current suddenly flows, and the voltage stays fixed.

**Step 2.** Circuit: resistor $R_s$ in front, Zener diode beside the load.

**Step 3.** **First test:** without the Zener the load would have $\dfrac{VR_L}{R_s+R_L}$. Is it above $V_Z$? If not, the Zener sleeps.

**Step 4.** Then $I=\dfrac{V-V_Z}{R_s}$, $I_L=\dfrac{V_Z}{R_L}$, $I_Z=I-I_L$.

**Step 5.** Largest $I_Z$: no load, largest input. Smallest: full load, smallest input.

**⭐ Result.** $I_Z=\dfrac{V-V_Z}{R_s}-\dfrac{V_Z}{R_L}$

**📎 Also useful.**

- Power of the diode $V_ZI_Z$: must stay below its limit: this gives the smallest $R_s$.
- Like the overflow pipe of a tank: the level stays, whatever runs in.

</details>

> 🟡 **Key idea:** The Zener fixes the voltage. Everything else is Ohm's law.

> 🟢 **Tip:** Write the three currents into the picture. Kirchhoff does the rest.

> 🔴 **Careful:** Do the sleep test first!



### ✋ Your turn

$10$ V, $R_s=200\ \Omega$, $V_Z=6$ V, load $1\ \mathrm{k\Omega}$. All currents?

<details><summary>💡 Hint</summary>

Test: $8.3$ V, awake.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{20}$ mA, $\mathbf6$ mA, $\mathbf{14}$ **mA** in the Zener.

</details>

### 🎓 Exam level

The same circuit, input between $8$ V and $16$ V. (a) Smallest and largest $I_Z$? (b) Largest power if the load is taken away? (c) Smallest load resistor at $8$ V so that it still works?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Both ends.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $10-6=\mathbf4$ **mA**, $50-6=\mathbf{44}$ **mA**.

**(b)** $50\text{ mA}\cdot6\text{ V}=\mathbf{0.3}$ **W**.

**(c)** All $10$ mA go to the load: $\mathbf{600\ \Omega}$.

**🔍 Test.** (c) $8\cdot\dfrac{600}{800}=6$ V: just at the border. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [A1](./02-solved-numericals.md#a1) · [A15](./02-solved-numericals.md#a15) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [JM8](./06-iit-jee.md#jm8)

⬇️ **Why go deeper?** Diodes can also talk with light.

---

<a id="5-why-is-a-photodiode-used-in"></a>
## 🤿 8. Light out, light in

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** gap and photon.<br>
**The next question:** are an LED and a solar cell the same thing?

🎬 Left a pair meets and makes a photon. Right a photon makes a pair.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Light out, light in">

<img src="./assets/deep/depth8.webp" width="600" alt="8. LED, photodiode, solar cell">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **LED**, forward: electrons fall over the gap, each gives a photon: $\lambda\approx\dfrac{1240}{E_g}$.

**Step 2.** **Photodiode**, reverse: light makes pairs in the layer, the field pulls them apart.

**Step 3.** Why reverse? Light makes the same number of extra electrons and holes. Forward the current is already large: the change is not seen. Reverse there is almost nothing, so the light current **is** the current.

**Step 4.** **Solar cell:** no battery at all. The field pushes electrons to n and holes to p. So p becomes **plus**. Outside, current leaves the cell at p.

**Step 5.** Gap about $1.5$ eV is best for sunlight.

**⭐ Result.** photon is seen only if $h\nu\ge E_g$

**📎 Also useful.**

<a id="6-led-photodiode-solar-cell-th"></a>

| | Bias | Energy |
|---|---|---|
| LED | forward | current → light |
| photodiode | reverse | light → signal |
| solar cell | none | light → power |

- Silicon and germanium make no good LEDs: their electrons need a push from the crystal as well (indirect gap). GaAs, GaN, GaP do.
- White LED: a blue one with a yellow powder. Nobel Prize 2014 for the blue LED.
- Efficiency of a cell: $\dfrac{V_mI_m}{\text{light power}}$.

</details>

> 🟡 **Key idea:** The same border, used in both directions.

> 🟢 **Tip:** Red LED: about $1.9$ V, blue: about $2.8$ V: the voltage shows the gap.

> 🔴 **Careful:** Photon smaller than the gap: goes straight through, however bright.



### ✋ Your turn

A photodiode has a gap of $2.8$ eV. Can it see $600$ nm?

<details><summary>💡 Hint</summary>

$2.07$ eV.

</details>

<details><summary>✅ Answer</summary>

**No.**

</details>

### 🎓 Exam level

A solar cell of $100\ \mathrm{cm^2}$ gives $0.5$ V and $2.8$ A in sunlight of $1000\ \mathrm{W/m^2}$. (a) Efficiency? (b) How many cells in a row for a $12$ V battery ($14$ V needed)?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Power.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{1.4}{10}=\mathbf{14\ \%}$. **(b)** $\mathbf{28}$.

**🔍 Test.** Real panels for $12$ V have $36$ cells, a little spare for hot days. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [M13](./02-solved-numericals.md#m13) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P27](./03-practice.md#p27) · [P30](./03-practice.md#p30) · [P31](./03-practice.md#p31) · [P44](./03-practice.md#p44) · [JM3](./06-iit-jee.md#jm3)

⬇️ **Why go deeper?** Open and shut, $1$ and $0$: with this one can think.

---

<a id="gates"></a>
## 🤿 9. Thinking with switches

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** on and off.<br>
**The next question:** how can switches calculate?

🎬 All four cases of A and B, one after the other. See which lamp burns.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Gates">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Logic gates">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **AND** $A\cdot B$: both. **OR** $A+B$: at least one. **NOT** $\overline A$.

**Step 2.** **NAND** $\overline{A\cdot B}$, **NOR** $\overline{A+B}$: each of them alone can build everything.

**Step 3.** **XOR:** exactly one. **XNOR:** both equal.

**Step 4.** **De Morgan:** $\overline{A\cdot B}=\overline A+\overline B$ and $\overline{A+B}=\overline A\cdot\overline B$: break the bar, change the sign.

**Step 5.** Unknown circuit: write a table with all $4$ cases, one gate after the other.

**⭐ Result.** $\overline{A\cdot B}=\overline A+\overline B,\qquad\overline{A+B}=\overline A\cdot\overline B$

**📎 Also useful.**

- Rules: $A+AB=A$, $A+\overline AB=A+B$, $A+1=1$, $A\cdot\overline A=0$.
- NOT from NAND: join the inputs. AND: NAND + NOT. OR: two NOTs in front of a NAND. XOR: four NANDs.
- Diodes: p sides together over a resistor: AND. n sides together: OR.
- **Transistor** (older questions): $I_E=I_B+I_C$, $\beta=\dfrac{I_C}{I_B}$, $\alpha=\dfrac{I_C}{I_E}=\dfrac\beta{1+\beta}$; emitter circuit: voltage gain $\beta\dfrac{R_C}{R_{in}}$, output upside down.

</details>

> 🟡 **Key idea:** When in doubt: the table. Four lines, no mistakes.

> 🟢 **Tip:** NAND is $0$ only for $1,1$. NOR is $1$ only for $0,0$.

> 🔴 **Careful:** $\overline{A\cdot B}\ne\overline A\cdot\overline B$.



### ✋ Your turn

Simplify $\overline{\overline A\cdot\overline B}$.

<details><summary>💡 Hint</summary>

Break the bar.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{A+B}$: OR.

</details>

### 🎓 Exam level

$Y=\overline{\overline{A\cdot\overline{AB}}\cdot\overline{B\cdot\overline{AB}}}$ (four NANDs). Which gate?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Break the outer bar.

</details>

<details><summary>✅ <b>Solution</b></summary>

$Y=A\overline{AB}+B\overline{AB}=(A+B)(\overline A+\overline B)=A\overline B+\overline AB$: **XOR**.

**🔍 Test.** $1,1$: inner NAND $0$, both next ones $1$, last one $0$. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [M15](./02-solved-numericals.md#m15) · [A4](./02-solved-numericals.md#a4) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [A8](./02-solved-numericals.md#a8) · [A14](./02-solved-numericals.md#a14) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P16](./03-practice.md#p16) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [P43](./03-practice.md#p43) · [P45](./03-practice.md#p45) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Carriers on demand | 1, 2, 3 | Heat, light or a pinch of foreign atoms make electrons and holes. |
| A border with one direction | 4, 5, 6, 7, 8 | The p-n junction: diode, rectifier, Zener, LED, solar cell. |
| Switches can think | 9 | NAND alone builds every computer. |

### 🏁 The last dive

A charger: transformer $9$ V (rms), silicon bridge, large capacitor, then $R_s=150\ \Omega$ and a Zener diode of $5$ V. The load takes $20$ mA. (a) Voltage at the capacitor? (b) Currents in $R_s$ and in the Zener? (c) What happens in the Zener if the load is taken off? Power? (d) A red LED ($1.9$ V, $10$ mA) shall show "on" at the $5$ V output. Which resistor? Its wavelength? (e) The LED shall only burn if the charger is on AND the battery is **not** full. Write $Y$. Build it with NANDs.

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Peak minus $1.4$ (depth 6).
2. Zener (depth 7).
3. No load (depth 7).
4. Diode + resistor (depth 5), $1240/E$ (depth 8).
5. Gates (depth 9).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $12.7-1.4=\mathbf{11.3}$ **V**.

**(b)** $\dfrac{6.3}{150}=\mathbf{42}$ **mA**, $42-20=\mathbf{22}$ **mA**.

**(c)** All $42$ mA go through it: $\mathbf{0.21}$ **W**.

**(d)** $\dfrac{5-1.9}{0.01}=\mathbf{310\ \Omega}$; $\dfrac{1240}{1.9}=\mathbf{653}$ **nm**.

**(e)** $Y=\mathbf{A\cdot\overline B}$: NAND as NOT for $B$, then a NAND of $A$ and $\overline B$, then again a NAND as NOT: $\mathbf3$ **NANDs**.

**🔍 Does it make sense?** Sleep test: load $\dfrac5{0.02}=250\ \Omega$: $11.3\cdot\dfrac{250}{400}=7.1$ V, more than $5$: the Zener is awake ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The city of little gates](https://namansinghpatel.github.io/JEE-Forge/play/semiconductors.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Diode:** guess checked afterwards?
- **Silicon:** $0.7$ V for each diode, two in a bridge?
- **Zener:** sleep test done?
- **Light:** photon larger than the gap?
- **Gate:** all four lines of the table?

</details>

> 🟢 **Tip:** A chip with a thousand million transistors is built only from the nine depths of this chapter.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Hot semiconductor: resistance **falls**.
> - [ ] $n_h=\frac{n_i^2}{n_e}$, not $n_i$.
> - [ ] Field in the layer: from n to p.
> - [ ] Bridge: two diodes: $1.4$ V lost.
> - [ ] Zener: test first if it breaks down at all.
> - [ ] Largest $I_Z$: no load, largest input.
> - [ ] $\overline{A\cdot B}\ne\overline A\cdot\overline B$.
> - [ ] XNOR of $1,1$ is $1$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
