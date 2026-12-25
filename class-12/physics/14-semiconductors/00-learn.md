# Semiconductor Electronics — Learn It Step by Step

> **Start here if the chapter is new for you.** A grain of sand that decides, shines, sees and calculates. Everything starts with one free place in a crystal.
> You need only: Ohm's law, the sign rules of charges, and $E=\frac{1240}\lambda$ eV.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Can the electron move?](#l1) 🎬
2. [One foreign atom in a million](#l2) 🎬
3. [How well does it conduct?](#l3)
4. [Where p meets n](#l4) 🎬
5. [A one-way street](#l5) 🎬
6. [Diodes in a circuit](#l6)
7. [Make a direct current](#l7) 🎬
8. [A voltage that does not move](#l8) 🎬
9. [Light in, light out](#l9) 🎬
10. [Machines that say yes or no](#l10) 🎬
11. [Break the bar](#l11)
12. [Cut, hold and amplify](#l12)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Can the electron move?

![1. Can the electron move?](./assets/learn/l1.webp)

🎬 **Moving picture.** Heat lifts them, one by one.

![Moving picture: gap](./assets/anim/gap.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A car park with two floors. The lower one is completely full: no car can move. Lift **one** car to the empty upper floor: now it can drive, and below there is a gap, so the others can move up one by one.


**🤔 Think**

1. In a crystal electrons live on two "floors": the lower band is full, the upper one empty.
2. A full band cannot carry current.
3. Metal: no gap. Insulator: large gap ($\gt3$ eV). Semiconductor: about $1$ eV.
4. Heat or light lifts some: a free **electron** above, a **hole** below. Both carry current.
5. Pure material: always equal numbers: $n_e=n_h=n_i$.
6. Hot: many more: resistance **falls**. (Metal: it rises.)

**⭐ Result**

$$\boxed{\lambda\le\frac{1240}{E_g}\ \text{nm},\qquad n_i\propto e^{-\frac{E_g}{2kT}}}$$

**🔍 Test it**

Silicon $1.1$ eV: all visible light is swallowed (it looks dark). Diamond $5.4$ eV: visible light passes: clear. Correct.

**⚠️ A common wrong idea**

"Heat always makes resistance larger."

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is a silicon device destroyed by its own heat so easily?

*Answer:* Hotter: more current: hotter still.

**Step 1 (easy).** Gap $2.48$ eV: longest wave that is swallowed?

*Answer:* $\mathbf{500}$ **nm**.

**Step 2 (medium).** Pure material: electrons carry $\frac34$ of the current. $\mu_e:\mu_h$?

*Answer:* $\mathbf{3:1}$.

**Step 3 (hard).** $n_i$ becomes $e^2$ times as large when $\frac1{kT}$ falls by $4\ \mathrm{eV^{-1}}$. $E_g$?

*Answer:* $\frac{E_g}2\cdot4=2$: $\mathbf1$ **eV**.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--longest-wave) · [P1](./03-practice.md#p1--name-it) · [P2](./03-practice.md#p2--warm-up) · [P3](./03-practice.md#p3--pure) · [M3](./02-solved-numericals.md#m3--heat-it) · [M6](./02-solved-numericals.md#m6--electrons-and-holes-share) · [P16](./03-practice.md#p16--same-factor)

---

<a id="l2"></a>
## 2. One foreign atom in a million

![2. One foreign atom in a million](./assets/learn/l2.webp)

🎬 **Moving picture.** The hole wanders, although only electrons move.

![Moving picture: dope](./assets/anim/dope.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A dance with pairs only. One guest too many: he walks around free. One guest too few: somebody is without a partner, and this empty place wanders through the hall.


**🤔 Think**

1. Silicon: $4$ outer electrons, $4$ bonds.
2. Phosphorus has $5$: one is left over: free electron: **n**.
3. Boron has $3$: one bond is empty: hole: **p**.
4. More electrons meet more holes: holes get fewer. The product stays: $n_en_h=n_i^2$.
5. Everything is still neutral: each foreign atom brought its own protons.

**⭐ Result**

$$\boxed{n_en_h=n_i^2}$$

**🔍 Test it**

Pure: $n_i\cdot n_i$. Correct.

**⚠️ A common wrong idea**

"n-type is negatively charged."

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Both phosphorus and boron, equal numbers: what do you get?

*Answer:* They cancel: like pure material.

**Step 1 (easy).** $n_i=10^{16}$, $n_e=10^{21}$: $n_h$?

*Answer:* $\mathbf{10^{11}}$.

**Step 2 (medium).** $n_h=4n_i$: $\frac{n_h}{n_e}$?

*Answer:* $\mathbf{16}$.

**Step 3 (hard).** $5\times10^{28}$ atoms, one donor for $10^8$ atoms, $n_i=1.5\times10^{16}$. How many times more carriers than pure (electrons only)?

*Answer:* $\frac{5\times10^{20}}{1.5\times10^{16}}=\mathbf{3.3\times10^4}$.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--which-type) · [B3](./02-solved-numericals.md#b3--one-in-a-million) · [P4](./03-practice.md#p4--majority) · [P5](./03-practice.md#p5--charge) · [P6](./03-practice.md#p6--donor) · [M2](./02-solved-numericals.md#m2--boron) · [P17](./03-practice.md#p17--both-kinds)

---

<a id="l3"></a>
## 3. How well does it conduct?

![3. How well does it conduct?](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Traffic on a road: number of cars times speed. Here two kinds of cars drive in opposite directions, and both count.


**🤔 Think**

1. Speed is $\propto$ field: $v=\mu E$. $\mu$: mobility.
2. Current per area: $e\thinspace n\thinspace v$.
3. Electrons go one way, holes the other, charges opposite: the currents **add**.
4. $\sigma=e(n_e\mu_e+n_h\mu_h)$, $\rho=\frac1\sigma$.
5. Doped: only the majority counts.

**⭐ Result**

$$\boxed{\sigma=e(n_e\mu_e+n_h\mu_h)}$$

**🔍 Test it**

Germanium pure: $0.45\ \Omega$ m; copper $10^{-8}$. Between metal and glass ($10^{12}$). Correct.

**⚠️ A common wrong idea**

Subtracting the two currents, because they go in opposite directions.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is n-silicon better than p-silicon with the same doping?

*Answer:* Electrons are about three times as mobile.

**Step 1 (easy).** $\mu=0.15$, $E=200$ V/m: speed?

*Answer:* $\mathbf{30}$ **m/s**.

**Step 2 (medium).** n-type with $\sigma=160$ S/m, $\mu_e=0.1$: $n_e$?

*Answer:* $\frac{160}{1.6\times10^{-20}}=\mathbf{10^{22}}$.

**Step 3 (hard).** A little boron is put into pure material with $\mu_e=4\mu_h$ until $n_e=\frac{n_i}2$, $n_h=2n_i$. Does $\sigma$ grow?

*Answer:* Before $5$, now $2+2=4$ (in $en_i\mu_h$): **it falls**.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--pure-germanium) · [P18](./03-practice.md#p18--mostly-electrons) · [A12](./02-solved-numericals.md#a12--worst-conductor) · [P31](./03-practice.md#p31--speed)

---

<a id="l4"></a>
## 4. Where p meets n

![4. Where p meets n](./assets/learn/l4.webp)

🎬 **Moving picture.** Watch the width of the empty layer.

![Moving picture: junc](./assets/anim/junc.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two crowds meet at a border: from both sides people cross and form pairs. Soon there is an empty strip at the border, and guards on both sides let nobody through.


**🤔 Think**

1. Electrons spread to p, holes to n, and vanish in pairs.
2. The foreign atoms cannot move: bare **minus** in p, bare **plus** in n.
3. So a field from n to p: it drives electrons back to n.
4. Balance: as many drift back as spread out. No current.
5. The step in voltage: $0.7$ V (Si), $0.3$ V (Ge).
6. Equal charge on both sides: the weakly doped side needs a **wider** strip.

**⭐ Result**

$$\boxed{E=\frac{V_0}d\ (\text{n}\to\text{p}),\qquad N_Ad_p=N_Dd_n}$$

**🔍 Test it**

$0.7$ V on $0.5\ \mu\mathrm m$: over a million volt per metre: strong enough to stop the crowd.

**⚠️ A common wrong idea**

"p is positive, so the layer is plus at p." There it is **minus**.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can you light a lamp with the $0.7$ V of the barrier?

*Answer:* No: at the metal contacts other steps cancel it.

**Step 1 (easy).** $0.3$ V, $3\times10^{-7}$ m: field?

*Answer:* $\mathbf{10^6}$ **V/m**.

**Step 2 (medium).** $N_A=10^{22}$, $N_D=10^{21}$, $d_n=1\ \mu\mathrm m$: $d_p$?

*Answer:* $\mathbf{0.1\ \mu m}$.

**Step 3 (hard).** An electron from n with $0.5$ eV runs against a barrier of $0.7$ V. How much energy is missing?

*Answer:* $\mathbf{0.2}$ **eV**.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--field-in-the-layer) · [P7](./03-practice.md#p7--ions) · [P8](./03-practice.md#p8--reverse) · [P19](./03-practice.md#p19--diffusion-or-drift) · [A10](./02-solved-numericals.md#a10--which-side-is-wider) · [P41](./03-practice.md#p41--heavy-side)

---

<a id="l5"></a>
## 5. A one-way street

![5. A one-way street](./assets/learn/l5.webp)

🎬 **Moving picture.** The voltage goes slowly from minus to plus.

![Moving picture: curve](./assets/anim/curve.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A door that opens only outwards. Push from inside: after a little force it flies open. Push from outside: it closes even tighter.


**🤔 Think**

1. Plus at p pushes holes and electrons into the layer: thin, barrier low: current.
2. It starts at about $0.7$ V, then rises very steeply.
3. Plus at n pulls the carriers away: wide layer. Only the few minority carriers cross: $\mu\mathrm A$.
4. Large reverse voltage: breakdown.
5. Steep curve: $60$ mV more: ten times the current.

**⭐ Result**

$$\boxed{I=I_0\left(e^{\frac{eV}{kT}}-1\right),\qquad r=\frac{\Delta V}{\Delta I}}$$

**🔍 Test it**

$V=0$: $I=0$. Large minus: $-I_0$. Correct.

**⚠️ A common wrong idea**

Drawing the breakdown upwards (coaching notes): in reverse the current is negative: **down**.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How do you find the arrow side of a diode with an ohmmeter?

*Answer:* It shows a small value only if its plus is at p.

**Step 1 (easy).** $3.7$ V, Si diode, $100\ \Omega$: current?

*Answer:* $\mathbf{30}$ **mA**.

**Step 2 (medium).** $26$ mV / $I$: dynamic resistance at $13$ mA?

*Answer:* $\mathbf{2\ \Omega}$.

**Step 3 (hard).** $1$ mA at $0.60$ V. Voltage for $100$ mA?

*Answer:* $0.60+2\cdot0.06=\mathbf{0.72}$ **V**.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--forward) · [B8](./02-solved-numericals.md#b8--turned-around) · [B13](./02-solved-numericals.md#b13--dynamic-resistance) · [P9](./03-practice.md#p9--drop) · [P20](./03-practice.md#p20--largest-slope) · [A5](./02-solved-numericals.md#a5--ten-times-the-current) · [P39](./03-practice.md#p39--room-temperature) · [P40](./03-practice.md#p40--far-reverse)

---

<a id="l6"></a>
## 6. Diodes in a circuit

![6. Diodes in a circuit](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Water pipes with flaps. Do not calculate at first. Ask only: which flap is open? The closed pipes you may take away, and the rest is easy.


**🤔 Think**

1. Off: cut the branch out. On: a battery of $0.7$ V (ideal: a wire).
2. Not clear? **Assume**, solve, **check**.
3. On must have current along the arrow. Off must have a lower arrow side.
4. Two diodes in parallel: the smaller drop wins. In series: drops add.
5. One point, several diodes away from it: the lowest cathode wins. Towards it: the highest anode wins.

**⭐ Result**

$$\boxed{\text{assume}\to\text{solve}\to\text{check}}$$

**🔍 Test it**

Wrong assumption "both on" with $4$ V and $6$ V: $X$ would have two potentials. Impossible: so it is wrong. The method finds its own mistakes.

**⚠️ A common wrong idea**

Current shares equally in parallel diodes.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why must a diode never be put directly on a $5$ V battery?

*Answer:* It would hold $0.7$ V; the rest drives a huge current. A resistor is needed.

**Step 1 (easy).** $10$ V, $1\ \mathrm{k\Omega}$, two silicon diodes in series: current?

*Answer:* $\mathbf{8.6}$ **mA**.

**Step 2 (medium).** $+6$ V over $1\ \mathrm{k\Omega}$ to $X$; from $X$ $2\ \mathrm{k\Omega}$ to earth, and an ideal diode to a $3$ V source. $X$?

*Answer:* Without diode $4$ V $\gt3$: on: $\mathbf3$ **V**.

**Step 3 (hard).** The same: current in the diode?

*Answer:* $3-1.5=\mathbf{1.5}$ **mA**.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1--two-branches) · [M10](./02-solved-numericals.md#m10--two-diodes-side-by-side) · [M11](./02-solved-numericals.md#m11--one-behind-the-other) · [P21](./03-practice.md#p21--back-to-back) · [P22](./03-practice.md#p22--lamp) · [A2](./02-solved-numericals.md#a2--real-resistance) · [A3](./02-solved-numericals.md#a3--who-wins) · [A13](./02-solved-numericals.md#a13--depends-on-the-direction) · [P34](./03-practice.md#p34--lowest-wins) · [P35](./03-practice.md#p35--highest-wins)

---

<a id="l7"></a>
## 7. Make a direct current

![7. Make a direct current](./assets/learn/l7.webp)

🎬 **Moving picture.** One diode wastes half. Four diodes use all.

![Moving picture: rect](./assets/anim/rect.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A swing goes to and fro. You want only pushes to one side. One diode takes every second push. A clever ring of four turns the others around.


**🤔 Think**

1. One diode: only the upper halves. Mean of a sine hump: $\frac{2V_m}\pi$, but only half the time: $\frac{V_m}\pi$.
2. Bridge: whichever end is plus, the current runs the same way through the load. Mean $\frac{2V_m}\pi$.
3. Bumps per second: $f$ and $2f$.
4. Bridge with silicon: $2\cdot0.7$ V lost. Centre tap: one diode, but double reverse voltage.
5. "$230$ V" means rms: peak $=\sqrt2\cdot230$.

**⭐ Result**

$$\boxed{\frac{V_m}\pi,\ f\qquad\frac{2V_m}\pi,\ 2f}$$

**🔍 Test it**

Full wave: rms stays $\frac{V_m}{\sqrt2}$ as in alternating voltage: heat does not ask for the direction. Correct.

**⚠️ A common wrong idea**

The output of a rectifier is constant. It is only never negative.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** One of the four diodes burns out (open). What comes out?

*Answer:* Half-wave.

**Step 1 (easy).** Peak $31.4$ V: mean of full wave?

*Answer:* $\mathbf{20}$ **V**.

**Step 2 (medium).** Rms value of half-wave with peak $V_m$?

*Answer:* $\mathbf{\frac{V_m}2}$.

**Step 3 (hard).** Efficiency of the ideal full wave: $\frac{\text{mean}^2}{\text{rms}^2}$?

*Answer:* $\frac{4/\pi^2}{1/2}=\mathbf{81\%}$.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--hum) · [B14](./02-solved-numericals.md#b14--mean-value) · [P10](./03-practice.md#p10--how-many) · [M12](./02-solved-numericals.md#m12--from-the-mains) · [M14](./02-solved-numericals.md#m14--bridge-of-silicon) · [P23](./03-practice.md#p23--peak-from-mean) · [P24](./03-practice.md#p24--sixty-hertz)

---

<a id="l8"></a>
## 8. A voltage that does not move

![8. A voltage that does not move](./assets/learn/l8.webp)

🎬 **Moving picture.** The input swings, the load feels nothing.

![Moving picture: zener](./assets/anim/zener.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A bath with an overflow. If more water comes in, more runs over the edge. The level stays. The Zener is the overflow of electricity.


**🤔 Think**

1. Reverse breakdown: voltage fixed at $V_Z$, any current.
2. First remove the Zener: does the load get more than $V_Z$? If not, it sleeps.
3. Resistor: $I=\frac{V_{in}-V_Z}{R_s}$. Load: $\frac{V_Z}{R_L}$. The Zener takes the rest.
4. Danger: largest input and no load: all into the Zener: $P=V_ZI$.
5. Limit: smallest $R_L$, when $I_Z=0$.

**⭐ Result**

$$\boxed{I_Z=\frac{V_{in}-V_Z}{R_s}-\frac{V_Z}{R_L}}$$

**🔍 Test it**

Without resistor $R_s$: division by $0$: the Zener dies. Correct: never forget $R_s$.

**⚠️ A common wrong idea**

The Zener is connected forward. (Then it is only a normal diode with $0.7$ V.)

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The load gets a smaller resistance. What happens to the total current?

*Answer:* Nothing. Load takes more, Zener less.

**Step 1 (easy).** $V_{in}=12$, $V_Z=5$, $R_s=350\ \Omega$, no load: $I_Z$?

*Answer:* $\mathbf{20}$ **mA**.

**Step 2 (medium).** Now with load $500\ \Omega$?

*Answer:* $20-10=\mathbf{10}$ **mA**.

**Step 3 (hard).** Down to which $V_{in}$ does it still regulate with this load?

*Answer:* $5+350\cdot0.01=\mathbf{8.5}$ **V**.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--first-regulator) · [P11](./03-practice.md#p11--where) · [M4](./02-solved-numericals.md#m4--smallest-load) · [M5](./02-solved-numericals.md#m5--do-not-burn-it) · [P25](./03-practice.md#p25--zener-off) · [P26](./03-practice.md#p26--zener-on) · [A1](./02-solved-numericals.md#a1--input-swings)

---

<a id="l9"></a>
## 9. Light in, light out

![9. Light in, light out](./assets/learn/l9.webp)

🎬 **Moving picture.** Two diodes: one gives light, the other one eats it.

![Moving picture: led](./assets/anim/led.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

An electron falls into a hole: light. Light hits a pair: electron and hole. The same process forwards and backwards, like loudspeaker and microphone.


**🤔 Think**

1. **LED**, forward: electrons fall over the gap: photon with $E_g$: the material makes the colour.
2. **Photodiode**, reverse: each photon with $E\ge E_g$ makes a pair, the field separates it: current $\propto$ brightness.
3. **Solar cell**, no battery: electrons to n, holes to p: **p becomes plus**.
4. Best point of a cell: neither open ($I=0$) nor short-circuited ($V=0$); in between.
5. Sun: gap near $1.5$ eV is best. Smaller: little voltage. Larger: most photons pass.

**⭐ Result**

$$\boxed{\lambda_{LED}=\frac{1240}{E_g}\ \text{nm}}$$

**🔍 Test it**

$1.9$ eV: red, $2.7$ eV: blue. Blue needs more volt. Correct.

**⚠️ A common wrong idea**

"The upper n-layer of a solar cell is the plus pole" (coaching notes). Electrons gather there: **minus**.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does silicon make no visible LED?

*Answer:* $1.1$ eV is infrared (and silicon gives nearly all energy as heat).

**Step 1 (easy).** Green $550$ nm: gap?

*Answer:* $\mathbf{2.25}$ **eV**.

**Step 2 (medium).** $1$ mW of $620$ nm, every photon gives one electron: photocurrent?

*Answer:* $\frac{1\text{ mW}}{2\text{ V}}=\mathbf{0.5}$ **mA**.

**Step 3 (hard).** $36$ solar cells of $0.5$ V, $3$ A in series: voltage and largest current?

*Answer:* $\mathbf{18}$ **V,** $\mathbf3$ **A**.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--can-it-see) · [B5](./02-solved-numericals.md#b5--red-led) · [P12](./03-practice.md#p12--seeing) · [P13](./03-practice.md#p13--plus-pole) · [M13](./02-solved-numericals.md#m13--how-good-is-the-cell) · [P27](./03-practice.md#p27--blue-light)

---

<a id="l10"></a>
## 10. Machines that say yes or no

![10. Machines that say yes or no](./assets/learn/l10.webp)

🎬 **Moving picture.** Follow the lamps.

![Moving picture: gate](./assets/anim/gate.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two switches and a lamp. One after the other: the lamp needs both: AND. Side by side: one is enough: OR.


**🤔 Think**

1. $1$ = high voltage, $0$ = low.
2. AND: multiply. OR: at least one. NOT: turn around.
3. NAND, NOR: AND, OR turned around.
4. XOR: $1$ if they are **different**. XNOR: $1$ if **equal**.
5. Two diodes into a resistor to earth: OR. Two diodes out of a resistor to $+5$ V: AND.
6. A table with $k$ inputs has $2^k$ lines.

**⭐ Result**

$$\boxed{Y=A\cdot B,\quad A+B,\quad\overline A}$$

**🔍 Test it**

XNOR of $1,1$: equal: $1$ (on page 18 of the coaching notes it is wrong).

**⚠️ A common wrong idea**

$1+1=2$. In logic $1+1=1$.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Adding two one-digit binary numbers: which gate gives the sum digit, which the carry?

*Answer:* XOR and AND.

**Step 1 (easy).** NOR of $0,1$?

*Answer:* $\mathbf0$.

**Step 2 (medium).** A NOR with one input fixed at $0$: which gate for the other one?

*Answer:* **NOT**.

**Step 3 (hard).** Three inputs, AND of all, then NOT. For how many inputs is it $1$?

*Answer:* $\mathbf7$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--one-line-of-the-table) · [B12](./02-solved-numericals.md#b12--joined-inputs) · [P14](./03-practice.md#p14--both-ones) · [P15](./03-practice.md#p15--both-zeros) · [M7](./02-solved-numericals.md#m7--diodes-make-a-gate) · [P28](./03-practice.md#p28--xnor) · [P36](./03-practice.md#p36--diode-and)

---

<a id="l11"></a>
## 11. Break the bar

![11. Break the bar](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

"I do **not** like (tea or coffee)" means: not tea **and** not coffee. The "or" became an "and". That is the whole rule.


**🤔 Think**

1. $\overline{A+B}=\overline A\cdot\overline B$: neither, nor.
2. $\overline{A\cdot B}=\overline A+\overline B$: at least one is missing.
3. Two bars over the same thing cancel.
4. Helpers: $A+\overline A=1$, $A\cdot\overline A=0$, $A+AB=A$.
5. Circuit given: write the output of each gate, step by step, from left to right.
6. NAND only: NOT = joined inputs; AND = NAND + NOT; OR = NOT, NOT, NAND.

**⭐ Result**

$$\boxed{\overline{A+B}=\overline A\cdot\overline B,\qquad\overline{A\cdot B}=\overline A+\overline B}$$

**🔍 Test it**

$A=1,B=0$: left $\overline1=0$; right $0\cdot1=0$. Correct.

**⚠️ A common wrong idea**

$\overline{A\cdot B}=\overline A\cdot\overline B$: test $1,0$: $1$ and $0$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How can you always be sure about a formula with two inputs?

*Answer:* Test all four lines.

**Step 1 (easy).** $\overline{\overline A+B}$?

*Answer:* $\mathbf{A\cdot\overline B}$.

**Step 2 (medium).** $(A+B)\cdot(\overline A+B)$?

*Answer:* $\mathbf B$.

**Step 3 (hard).** $\overline{A\cdot B}\cdot(A+B)$: which gate?

*Answer:* **XOR**.

</details>

🎯 **More of this kind:** [M8](./02-solved-numericals.md#m8--shorten) · [M9](./02-solved-numericals.md#m9--four-nands) · [M15](./02-solved-numericals.md#m15--how-often-one) · [P29](./03-practice.md#p29--not-a-and-not-b) · [P30](./03-practice.md#p30--absorb) · [A4](./02-solved-numericals.md#a4--only-nor) · [A14](./02-solved-numericals.md#a14--bars-over-bars) · [P32](./03-practice.md#p32--nand-to-and) · [P33](./03-practice.md#p33--nand-to-or)

---

<a id="l12"></a>
## 12. Cut, hold and amplify

![12. Cut, hold and amplify](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A diode with a battery is a ceiling: the voltage can jump as high as it likes, at $3.7$ V it hits its head.


**🤔 Think**

1. **Clip:** diode and battery $V_0$ at the output: on: output fixed at $V_0+0.7$; off: output = input.
2. **Peak:** diode fills a capacitor to $V_m$; it cannot flow back. At the other peak the diode has $2V_m$ against it.
3. **Charging:** current flows only while the source is above the battery.
4. **Transistor:** the base is thin: nearly all electrons of the emitter fly on to the collector. $I_E=I_B+I_C$.
5. $\beta=\frac{I_C}{I_B}$: small current steers a large one. Gain: $\beta\frac{R_C}{R_{in}}$, output upside down.

**⭐ Result**

$$\boxed{\beta=\frac{I_C}{I_B}=\frac\alpha{1-\alpha},\qquad V_{clip}=V_0+0.7\ \text{V}}$$

**🔍 Test it**

$\alpha=0.98$: $49$; back: $\frac{49}{50}=0.98$. Correct.

**⚠️ A common wrong idea**

The transistor makes energy. The energy comes from the battery.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why upside down?

*Answer:* More base current: more collector current: more voltage lost at $R_C$: output falls.

**Step 1 (easy).** $I_B=20\ \mu\mathrm A$, $\beta=150$: $I_C$?

*Answer:* $\mathbf3$ **mA**.

**Step 2 (medium).** Input $12\sin\omega t$, ideal diode to a $6$ V battery at the output: part of the period that is cut?

*Answer:* $30^\circ$ to $150^\circ$: $\mathbf{\frac13}$.

**Step 3 (hard).** $10$ V, $R_C=2\ \mathrm{k\Omega}$, $\beta=100$: base current at which the collector voltage is just $0$?

*Answer:* $I_C=5$ mA: $\mathbf{50\ \mu A}$.

</details>

🎯 **More of this kind:** [A6](./02-solved-numericals.md#a6--emitter-circuit) · [A7](./02-solved-numericals.md#a7--three-currents) · [A8](./02-solved-numericals.md#a8--cut-off) · [A9](./02-solved-numericals.md#a9--charging-a-battery) · [A11](./02-solved-numericals.md#a11--peak-and-strain) · [A15](./02-solved-numericals.md#a15--both-sides) · [P37](./03-practice.md#p37--clip) · [P38](./03-practice.md#p38--doubler) · [P42](./03-practice.md#p42--base) · [P43](./03-practice.md#p43--beta) · [P44](./03-practice.md#p44--alpha) · [P45](./03-practice.md#p45--phase)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
