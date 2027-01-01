# Semiconductor Electronics — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $E_g$ = band gap, $n_i$ = carriers in the pure material, $n_e,n_h$ = electrons and holes per $\mathrm{m^3}$, $V_m$ = peak voltage. Diode drop: Si $0.7$ V, Ge $0.3$ V, ideal $0$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Longest wave · [B2](#b2) Which type? · [B3](#b3) One in a million · [B4](#b4) Can it see? · [B5](#b5) Red LED · [B6](#b6) Hum · [B7](#b7) Forward · [B8](#b8) Turned around · [B9](#b9) Field in the layer · [B10](#b10) First regulator · [B11](#b11) One line of the table · [B12](#b12) Joined inputs · [B13](#b13) Dynamic resistance · [B14](#b14) Mean value · [B15](#b15) Pure germanium

**🟡 Medium** — [M1](#m1) Two branches · [M2](#m2) Boron · [M3](#m3) Heat it · [M4](#m4) Smallest load · [M5](#m5) Do not burn it · [M6](#m6) Electrons and holes share · [M7](#m7) Diodes make a gate · [M8](#m8) Shorten · [M9](#m9) Four NANDs · [M10](#m10) Two diodes side by side · [M11](#m11) One behind the other · [M12](#m12) From the mains · [M13](#m13) How good is the cell? · [M14](#m14) Bridge of silicon · [M15](#m15) How often one?

**🔴 Advanced** — [A1](#a1) Input swings · [A2](#a2) Real resistance · [A3](#a3) Who wins? · [A4](#a4) Only NOR · [A5](#a5) Ten times the current · [A6](#a6) Emitter circuit · [A7](#a7) Three currents · [A8](#a8) Cut off · [A9](#a9) Charging a battery · [A10](#a10) Which side is wider? · [A11](#a11) Peak and strain · [A12](#a12) Worst conductor · [A13](#a13) Depends on the direction · [A14](#a14) Bars over bars · [A15](#a15) Both sides

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Longest wave

![B1 Longest wave](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Longest wavelength that lifts electrons over the gap: silicon ($1.1$ eV), germanium ($0.7$ eV)?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- "longest wavelength" → photon = gap

**2. Which idea, and why?** A longer wave has too little energy.

📖 **Not clear yet? Read:** [Lesson 1: Can the electron move?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $\frac{1240}{E_g}$.

**✅ Answer.** $1130$ nm; $1770$ nm

**🔍 Does it make sense?** $1.1\cdot1130=1243$. ✓

</details>

---

<a id="b2"></a>
### B2 · Which type?

![B2 Which type?](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Silicon with (a) phosphorus, (b) boron, (c) arsenic, (d) indium: n or p?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- foreign atom → count outer electrons

**2. Which idea, and why?** P, As: $5$. B, In: $3$.

📖 **Not clear yet? Read:** [Lesson 2: One foreign atom in a million](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $5$ or $3$ outer electrons.

**✅ Answer.** n, p, n, p

**🔍 Does it make sense?** Silicon itself has $4$. ✓

</details>

---

<a id="b3"></a>
### B3 · One in a million

![B3 One in a million](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Silicon ($5\times10^{28}$ atoms per $\mathrm{m^3}$, $n_i=1.5\times10^{16}$) gets $1$ arsenic atom per million. $n_e$, $n_h$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- "$1$ per million" → $10^{-6}$ of the atoms

**2. Which idea, and why?** Each arsenic gives one electron; then $n_en_h=n_i^2$.

📖 **Not clear yet? Read:** [Lesson 2: One foreign atom in a million](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $n_e=5\times10^{22}$; $n_h=\frac{n_i^2}{n_e}$.

**✅ Answer.** $5\times10^{22}$; $4.5\times10^9\ \mathrm{m^{-3}}$

**🔍 Does it make sense?** $\dfrac{2.25\times10^{32}}{5\times10^{22}}=4.5\times10^9$. ✓

</details>

---

<a id="b4"></a>
### B4 · Can it see?

![B4 Can it see?](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

A photodiode has a gap of $2.8$ eV. Does it see light of $6000$ nm?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "does it see" → compare photon and gap

**2. Which idea, and why?** The photon must lift an electron.

📖 **Not clear yet? Read:** [Lesson 9: Light in, light out](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $\frac{1240}{6000}=0.21$ eV.

**✅ Answer.** no

**🔍 Does it make sense?** $0.21\lt2.8$. ✓

</details>

---

<a id="b5"></a>
### B5 · Red LED

![B5 Red LED](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Gap of an LED: $1.9$ eV. Wavelength?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- LED and gap → $\dfrac{1240}{E_g}$

**2. Which idea, and why?** The photon gets the gap energy.

📖 **Not clear yet? Read:** [Lesson 9: Light in, light out](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $\frac{1240}{1.9}$.

**✅ Answer.** $653$ nm (red)

**🔍 Does it make sense?** $1.9\cdot653=1241$. ✓

</details>

---

<a id="b6"></a>
### B6 · Hum

![B6 Hum](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

$50$ Hz go into a half-wave and into a full-wave rectifier. Output frequencies?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- "half-wave", "full-wave" → bumps per period

**2. Which idea, and why?** Full wave also turns up the negative half.

📖 **Not clear yet? Read:** [Lesson 7: Make a direct current](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** One or two bumps per period.

**✅ Answer.** $50$ Hz; $100$ Hz

**🔍 Does it make sense?** $2\cdot50=100$. ✓

</details>

---

<a id="b7"></a>
### B7 · Forward

![B7 Forward](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

$5$ V, silicon diode forward, $200\ \Omega$ in series. Current?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- silicon forward → $0.7$ V stay at the diode

**2. Which idea, and why?** The rest lies on the resistor.

📖 **Not clear yet? Read:** [Lesson 5: A one-way street](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $\frac{5-0.7}{200}$.

**✅ Answer.** $21.5$ mA

**🔍 Does it make sense?** $0.0215\cdot200=4.3$. ✓

</details>

---

<a id="b8"></a>
### B8 · Turned around

![B8 Turned around](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

The same with the diode turned around?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "turned around" → reverse

**2. Which idea, and why?** No current, so no voltage on the resistor.

📖 **Not clear yet? Read:** [Lesson 5: A one-way street](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** Only some $\mu\mathrm A$.

**✅ Answer.** about $0$; the diode has the whole $5$ V

**🔍 Does it make sense?** $5-0\cdot200=5$. ✓

</details>

---

<a id="b9"></a>
### B9 · Field in the layer

![B9 Field in the layer](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Barrier $0.5$ V, layer $5\times10^{-7}$ m. Mean field? Direction?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- voltage and width → $\dfrac Vd$

**2. Which idea, and why?** In the layer: plus ions in n, minus ions in p.

📖 **Not clear yet? Read:** [Lesson 4: Where p meets n](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $\frac Vd$.

**✅ Answer.** $10^6$ V/m; from n to p

**🔍 Does it make sense?** $\dfrac{0.5}{5\times10^{-7}}=10^6$. ✓

</details>

---

<a id="b10"></a>
### B10 · First regulator

![B10 First regulator](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

$20$ V, $R_s=500\ \Omega$, Zener $8$ V, load $1\ \mathrm{k\Omega}$. Currents?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- Zener and load side by side → both have $8$ V

**2. Which idea, and why?** $R_s$ gets the rest and sets the total current.

📖 **Not clear yet? Read:** [Lesson 8: A voltage that does not move](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $\frac{12}{500}=24$ mA; $\frac8{1000}=8$ mA.

**✅ Answer.** total $24$, load $8$, Zener $16$ mA

**🔍 Does it make sense?** $24-8=16$. ✓

</details>

---

<a id="b11"></a>
### B11 · One line of the table

![B11 One line of the table](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

$A=1$, $B=0$. Output of AND, OR, NAND, NOR, XOR?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- gate names → read them as words

**2. Which idea, and why?** N turns the result round.

📖 **Not clear yet? Read:** [Lesson 10: Machines that say yes or no](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** Read the words.

**✅ Answer.** $0,1,1,0,1$

**🔍 Does it make sense?** NAND is the opposite of AND, NOR of OR. ✓

</details>

---

<a id="b12"></a>
### B12 · Joined inputs

![B12 Joined inputs](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Both inputs of a NAND are joined. Which gate is it? And with NOR?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "joined" → only two cases

**2. Which idea, and why?** $A\cdot A=A$ and $A+A=A$.

📖 **Not clear yet? Read:** [Lesson 10: Machines that say yes or no](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $\overline{A\cdot A}$; $\overline{A+A}$.

**✅ Answer.** NOT; NOT

**🔍 Does it make sense?** $0\to1$, $1\to0$. ✓

</details>

---

<a id="b13"></a>
### B13 · Dynamic resistance

![B13 Dynamic resistance](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

From $0.70$ V, $10$ mA to $0.75$ V, $20$ mA. Dynamic resistance? Static resistance at $0.70$ V?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- two points / one point → dynamic / static

**2. Which idea, and why?** Slope against simple ratio.

📖 **Not clear yet? Read:** [Lesson 5: A one-way street](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $\frac{0.05}{0.01}$; $\frac{0.70}{0.01}$.

**✅ Answer.** $5\ \Omega$; $70\ \Omega$

**🔍 Does it make sense?** $5\cdot10$ mA $=50$ mV. ✓

</details>

---

<a id="b14"></a>
### B14 · Mean value

![B14 Mean value](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Peak $10$ V, ideal diodes. Mean output of half-wave and full-wave rectifier?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "mean output" → $\dfrac{V_m}\pi$

**2. Which idea, and why?** Full wave has twice as many bumps.

📖 **Not clear yet? Read:** [Lesson 7: Make a direct current](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $\frac{10}\pi$; $\frac{20}\pi$.

**✅ Answer.** $3.18$ V; $6.37$ V

**🔍 Does it make sense?** $2\cdot3.18=6.37$. ✓

</details>

---

<a id="b15"></a>
### B15 · Pure germanium

![B15 Pure germanium](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

$n_i=2.4\times10^{19}\ \mathrm{m^{-3}}$, $\mu_e=0.39$, $\mu_h=0.19\ \mathrm{m^2/Vs}$. $\sigma$ and $\rho$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- pure → both kinds $n_i$

**2. Which idea, and why?** Both carry current.

📖 **Not clear yet? Read:** [Lesson 3: How well does it conduct?](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $1.6\times10^{-19}\cdot2.4\times10^{19}\cdot0.58$.

**✅ Answer.** $2.2$ S/m; $0.45\ \Omega$ m

**🔍 Does it make sense?** $3.84\cdot0.58=2.2$; $\dfrac1{2.2}=0.45$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Two branches

![M1 Two branches](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

$10$ V and $100\ \Omega$ feed two branches side by side: ideal diode forward with $100\ \Omega$; ideal diode reverse with $100\ \Omega$. Total current?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- ideal diodes → wire or cut

**2. Which idea, and why?** The reverse branch carries nothing.

**3. My strategy.** Draw it again without the cut branch, then Ohm.

📖 **Not clear yet? Read:** [Lesson 6: Diodes in a circuit](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Cut the second branch out.

**Step 1.** The reverse diode lets nothing through: take its branch away.

**Step 2.** Left: $100\ \Omega$, the forward diode (a wire) and $100\ \Omega$ in a row.

**Step 3.** $I=\dfrac{10}{200}=50$ mA.

**✅ Answer.** $50$ mA

**🔍 Does it make sense?** $200\cdot0.05=10$. ✓

**🩺 Where students slip.** $\frac{10}{150}=67$ mA.

</details>

---

<a id="m2"></a>
### M2 · Boron

![M2 Boron](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Silicon ($n_i=1.5\times10^{16}$) with $4.5\times10^{22}$ boron atoms per $\mathrm{m^3}$. $n_h$, $n_e$, type?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- boron → p; $n_h$ = number of boron atoms

**2. Which idea, and why?** $n_i$ is tiny against it.

**3. My strategy.** $n_h$, then $\dfrac{n_i^2}{n_h}$.

📖 **Not clear yet? Read:** [Lesson 2: One foreign atom in a million](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** $n_en_h=n_i^2$.

**Step 1.** Boron has $3$ outer electrons: each atom makes one hole: p-type, $n_h=4.5\times10^{22}$.

**Step 2.** $n_en_h=n_i^2$: $n_e=\dfrac{(1.5\times10^{16})^2}{4.5\times10^{22}}=5\times10^9$.

**✅ Answer.** $4.5\times10^{22}$; $5\times10^9$; p

**🔍 Does it make sense?** $4.5\cdot5=22.5$; powers $22+9=31$. ✓

**🩺 Where students slip.** $n_e=n_i$.

</details>

---

<a id="m3"></a>
### M3 · Heat it

![M3 Heat it](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Gap $1.2$ eV. How many times more carriers has the pure material at $600$ K than at $300$ K? (Only the exponential, $k=8.62\times10^{-5}$ eV/K)

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "how many times" → ratio of two exponentials

**2. Which idea, and why?** Everything in front drops out.

**3. My strategy.** Difference of the exponents, then $e^x$.

📖 **Not clear yet? Read:** [Lesson 1: Can the electron move?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** $e^{\frac{E_g}{2k}\left(\frac1{300}-\frac1{600}\right)}$.

**Step 1.** $\frac{1.2}{2\cdot8.62\times10^{-5}\cdot600}=11.6$.

**✅ Answer.** $1.1\times10^5$

**🔍 Does it make sense?** $e^{11.6}=1.09\times10^5$. ✓

**🩺 Where students slip.** Twice.

</details>

---

<a id="m4"></a>
### M4 · Smallest load

![M4 Smallest load](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

$15$ V, $R_s=300\ \Omega$, Zener $6$ V. Smallest load resistance so that the output stays $6$ V?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "smallest load resistance" → largest load current

**2. Which idea, and why?** Then the Zener gets nothing.

**3. My strategy.** Total current, all through the load.

📖 **Not clear yet? Read:** [Lesson 8: A voltage that does not move](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Border: $I_Z=0$.

**Step 1.** $R_s$ has $15-6=9$ V: total current $\dfrac9{300}=30$ mA.

**Step 2.** At the border the Zener gets nothing: all $30$ mA go through the load.

**Step 3.** $R_L=\dfrac6{0.030}=200\ \Omega$.

**✅ Answer.** $200\ \Omega$

**🔍 Does it make sense?** $200\cdot0.03=6$. ✓

**🩺 Where students slip.** Any load.

</details>

---

<a id="m5"></a>
### M5 · Do not burn it

![M5 Do not burn it](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Zener $10$ V, $1$ W, on a $30$ V source. Smallest $R_s$ (the load may be missing)?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- "$1$ W", "load may be missing" → worst case

**2. Which idea, and why?** Without load the Zener takes the whole current.

**3. My strategy.** Largest Zener current, then $R_s$.

📖 **Not clear yet? Read:** [Lesson 8: A voltage that does not move](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $I_{max}=\frac PV$.

**Step 1.** The Zener may carry $I=\dfrac PV=\dfrac1{10}=100$ mA.

**Step 2.** Without load it gets the whole current.

**Step 3.** $R_s$ has $30-10=20$ V: $R_s=\dfrac{20}{0.1}=200\ \Omega$.

**✅ Answer.** $200\ \Omega$

**🔍 Does it make sense?** $10\cdot0.1=1$ W. ✓

**🩺 Where students slip.** $\frac{30}{0.1}$.

</details>

---

<a id="m6"></a>
### M6 · Electrons and holes share

![M6 Electrons and holes share](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

In a semiconductor $n_e:n_h=7:5$ and the currents $I_e:I_h=7:4$. Ratio of the drift speeds?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- two ratios given → divide

**2. Which idea, and why?** Current = number × speed.

**3. My strategy.** Ratio of $I$ by ratio of $n$.

📖 **Not clear yet? Read:** [Lesson 1: Can the electron move?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** $I\propto nv$.

**Step 1.** $I=neAv$, so $v\propto\dfrac In$.

**Step 2.** $\dfrac{v_e}{v_h}=\dfrac{I_e}{I_h}\cdot\dfrac{n_h}{n_e}=\dfrac74\cdot\dfrac57=\dfrac54$.

**✅ Answer.** $5:4$

**🔍 Does it make sense?** $\dfrac75\cdot\dfrac54=\dfrac74$. ✓

**🩺 Where students slip.** $7:4$.

</details>

---

<a id="m7"></a>
### M7 · Diodes make a gate

![M7 Diodes make a gate](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Inputs $A,B$ ($0$ or $5$ V) go through a diode each (arrow away from the input) to one point; from there a resistor to earth. Which gate?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- diodes to one point, resistor to earth → test inputs

**2. Which idea, and why?** The highest input pulls the point up.

**3. My strategy.** Table of four lines.

📖 **Not clear yet? Read:** [Lesson 10: Machines that say yes or no](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** One high input is enough.

**Step 1.** The point is high ($4.3$ V) if $A$ or $B$ is high.

**✅ Answer.** OR

**🔍 Does it make sense?** $00$: no current, point at $0$. ✓

**🩺 Where students slip.** AND.

</details>

---

<a id="m8"></a>
### M8 · Shorten

![M8 Shorten](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Simplify (a) $A\cdot B+A\cdot\overline B$; (b) $\overline{\overline A\cdot\overline B}$; (c) $A+\overline A\cdot B$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- bars and products → rules or a table

**2. Which idea, and why?** Take out what is common.

**3. My strategy.** (a) take out $A$, (b) break the bar, (c) look for the zero line.

📖 **Not clear yet? Read:** [Lesson 11: Break the bar](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** $B+\overline B=1$; De Morgan.

**Step 1.** (a) Take out $A$: $A(B+\overline B)=A\cdot1=A$.

**Step 2.** (b) Break the long bar: $\overline{\overline A}+\overline{\overline B}=A+B$.

**Step 3.** (c) $A=1$: $1$. $A=0$: $B$. So it is $0$ only for $A=B=0$: $A+B$.

**✅ Answer.** $A$; $A+B$; $A+B$

**🔍 Does it make sense?** (c) $A=0,B=1$: $1$. $A=1$: $1$. ✓

**🩺 Where students slip.** (b) $A\cdot B$.

</details>

---

<a id="m9"></a>
### M9 · Four NANDs

![M9 Four NANDs](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

$C=\overline{A\cdot B}$, $D=\overline{A\cdot C}$, $E=\overline{B\cdot C}$, $Y=\overline{D\cdot E}$. Which gate?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- chain of gates → intermediate values

**2. Which idea, and why?** Small steps are safe.

**3. My strategy.** Table with columns $C,D,E,Y$.

📖 **Not clear yet? Read:** [Lesson 11: Break the bar](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Try all four inputs.

**Step 1.** $00$: $C=1,D=E=1$: $0$. $10$: $C=1,D=0$: $1$. $11$: $C=0,D=E=1$: $0$.

**✅ Answer.** XOR

**🔍 Does it make sense?** $01$ is like $10$, as it is symmetric. ✓

**🩺 Where students slip.** NAND.

</details>

---

<a id="m10"></a>
### M10 · Two diodes side by side

![M10 Two diodes side by side](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Silicon ($0.7$ V) and germanium ($0.3$ V) diode in parallel, both forward, $12$ V, $5\ \mathrm{k\Omega}$ in series. Current? Through which one?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- two kinds of diodes side by side → one voltage for both

**2. Which idea, and why?** Silicon needs $0.7$ V to open.

**3. My strategy.** Which opens first? Then the rest on the resistor.

📖 **Not clear yet? Read:** [Lesson 6: Diodes in a circuit](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** The smaller voltage wins.

**Step 1.** Germanium holds $0.3$ V: too little for silicon.

**✅ Answer.** $2.34$ mA, all through germanium

**🔍 Does it make sense?** $\dfrac{11.7}{5000}=2.34$ mA. ✓

**🩺 Where students slip.** Half and half.

</details>

---

<a id="m11"></a>
### M11 · One behind the other

![M11 One behind the other](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

The same diodes in series, both forward, $12$ V, $5.5\ \mathrm{k\Omega}$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- in series → both needed

**2. Which idea, and why?** Same current through both.

**3. My strategy.** Subtract both drops, Ohm.

📖 **Not clear yet? Read:** [Lesson 6: Diodes in a circuit](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Drops add.

**Step 1.** Same current through both diodes: the drops add: $0.7+0.3=1.0$ V.

**Step 2.** $I=\dfrac{12-1.0}{5500}=2.0$ mA.

**✅ Answer.** $2.0$ mA

**🔍 Does it make sense?** $0.7+0.3=1.0$; $\dfrac{11}{5500}=0.002$. ✓

**🩺 Where students slip.** $\frac{12-0.7}{5500}$.

</details>

---

<a id="m12"></a>
### M12 · From the mains

![M12 From the mains](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

$230$ V, transformer $10:1$, half-wave rectifier (ideal). Peak and mean output?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "$230$ V" → rms

**2. Which idea, and why?** The diode sees the peak.

**3. My strategy.** Transformer, $\sqrt2$, mean.

📖 **Not clear yet? Read:** [Lesson 7: Make a direct current](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $230$ V is the rms value.

**Step 1.** $230$ V is rms. Behind the transformer: $23$ V rms.

**Step 2.** Peak: $23\sqrt2=32.5$ V.

**Step 3.** Half-wave mean: $\dfrac{32.5}\pi=10.4$ V.

**✅ Answer.** $32.5$ V; $10.4$ V

**🔍 Does it make sense?** $32.5\cdot0.318=10.3$. ✓

**🩺 Where students slip.** Peak $23$ V.

</details>

---

<a id="m13"></a>
### M13 · How good is the cell?

![M13 How good is the cell?](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Solar cell of $1\ \mathrm{cm^2}$ in light of $100\ \mathrm{mW/cm^2}$: open $0.5$ V, short-circuited $30$ mA, best point $0.4$ V and $25$ mA. Efficiency?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "best point" → power out there

**2. Which idea, and why?** At the ends one of the two factors is zero.

**3. My strategy.** Out ÷ in.

📖 **Not clear yet? Read:** [Lesson 9: Light in, light out](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** Best point, not the ends.

**Step 1.** Light in: $100$ mW on $1$ cm².

**Step 2.** Best point: $0.4\cdot25=10$ mW.

**Step 3.** $\dfrac{10}{100}=10\%$.

**✅ Answer.** $10\%$

**🔍 Does it make sense?** $\dfrac{10}{100}=0.10$. ✓

**🩺 Where students slip.** $0.5\cdot30=15$ mW.

</details>

---

<a id="m14"></a>
### M14 · Bridge of silicon

![M14 Bridge of silicon](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Input peak $10$ V, bridge with silicon diodes. Peak output? How many diodes conduct at a time?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- bridge, silicon → two drops in the path

**2. Which idea, and why?** One diode on the way in, one on the way back.

**3. My strategy.** Peak minus both.

📖 **Not clear yet? Read:** [Lesson 7: Make a direct current](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** In and out: two diodes.

**Step 1.** In each half of the wave the current goes through two diodes: one in, one out.

**Step 2.** $10-2\cdot0.7=8.6$ V.

**✅ Answer.** $8.6$ V; $2$

**🔍 Does it make sense?** $2\cdot0.7=1.4$. ✓

**🩺 Where students slip.** $9.3$ V.

</details>

---

<a id="m15"></a>
### M15 · How often one?

![M15 How often one?](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

$Y=(A+B)\cdot\overline C$. For how many of the $8$ inputs is $Y=1$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- product of two parts → both must be $1$

**2. Which idea, and why?** Count each part alone.

**3. My strategy.** Choices for $A,B$ × choices for $C$.

📖 **Not clear yet? Read:** [Lesson 11: Break the bar](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** $C=0$ and not both $0$.

**Step 1.** $\overline C=1$ needs $C=0$.

**Step 2.** $A+B=1$: for $01$, $10$, $11$.

**Step 3.** $3\cdot1=3$ inputs.

**✅ Answer.** $3$

**🔍 Does it make sense?** $3\cdot1=3$. ✓

**🩺 Where students slip.** $6$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Input swings

![A1 Input swings](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

Zener $6$ V, $R_s=100\ \Omega$, load $300\ \Omega$; the input goes from $10$ V to $16$ V. Smallest and largest Zener current? Largest power in the Zener?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** The input swings, the Zener takes up the changes.

**2. What do the words tell me?**

- Zener holds $6$ V → load current constant

**3. What do I want, and what is my plan?**

- I want: Limits of $I_Z$, power.
- **My strategy:** Load current; total current for both inputs; subtract.

**4. Which idea, and why?** Everything that changes must go **through the Zener**.

📖 **Not clear yet? Read:** [Lesson 8: A voltage that does not move](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $I_L$ is fixed.

**Step 1.** Load: $\dfrac6{300}=20$ mA, always.

**Step 2.** Total: $\dfrac{10-6}{100}=40$ mA up to $\dfrac{16-6}{100}=100$ mA.

**Step 3.** Zener: $40-20=20$ mA to $100-20=80$ mA.

**Step 4.** Largest power: $6\cdot0.080=0.48$ W.

**✅ Answer.** $20$ mA; $80$ mA; $0.48$ W

**🔍 Does it make sense?** $6\cdot0.08=0.48$. ✓

**🩺 Where students slip.** $I_L$ also swings.

</details>

---

<a id="a2"></a>
### A2 · Real resistance

![A2 Real resistance](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

$6$ V and $100\ \Omega$ feed two branches: $D_1$ forward with $150\ \Omega$; $D_2$ reverse with $100\ \Omega$. Each diode has $50\ \Omega$ forward and $\infty$ backwards. Current?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** Two branches, one of them blocked.

**2. What do the words tell me?**

- "$\infty$ backwards" → branch is open

**3. What do I want, and what is my plan?**

- I want: Current.
- **My strategy:** Cut it out, add the resistances in the loop.

**4. Which idea, and why?** The forward diode counts as a **resistor** here.

📖 **Not clear yet? Read:** [Lesson 6: Diodes in a circuit](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** One branch is open.

**Step 1.** $D_2$ is reverse: its branch is open.

**Step 2.** Left: $100+150+50=300\ \Omega$ in a row.

**Step 3.** $I=\dfrac6{300}=20$ mA.

**✅ Answer.** $20$ mA

**🔍 Does it make sense?** $\dfrac6{300}=0.02$. ✓

**🩺 Where students slip.** Both branches.

</details>

---

<a id="a3"></a>
### A3 · Who wins?

![A3 Who wins?](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

From $+10$ V a $1\ \mathrm{k\Omega}$ resistor leads to a point $X$. From $X$ one ideal diode leads to a $4$ V source, another one to a $6$ V source (arrows away from $X$). Potential of $X$, currents?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** One point can send current to two sources.

**2. What do the words tell me?**

- two diodes, one point → who holds the point?

**3. What do I want, and what is my plan?**

- I want: Potential and currents.
- **My strategy:** Assume a case, calculate, check both diodes.

**4. Which idea, and why?** A point can have only **one** potential.

📖 **Not clear yet? Read:** [Lesson 6: Diodes in a circuit](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** Assume both on: impossible.

**Step 1.** The $4$ V path holds $X$ at $4$ V. Then the other one has $4\lt6$: off.

**✅ Answer.** $4$ V; $6$ mA; $0$

**🔍 Does it make sense?** $\dfrac{10-4}{1000}=6$ mA; $4\lt6$: off is right. ✓

**🩺 Where students slip.** $X=5$ V.

</details>

---

<a id="a4"></a>
### A4 · Only NOR

![A4 Only NOR](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

$\overline A$ and $\overline B$ are made with one NOR each and go into a third NOR. $Y$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** A gate is built from three equal gates.

**2. What do the words tell me?**

- one NOR each with joined inputs → NOT

**3. What do I want, and what is my plan?**

- I want: The whole function.
- **My strategy:** Write $Y$ with bars, break the long one.

**4. Which idea, and why?** Breaking a bar **turns** $+$ into $\cdot$.

📖 **Not clear yet? Read:** [Lesson 11: Break the bar](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** $\overline{\overline A+\overline B}$.

**Step 1.** NOR with joined inputs gives $\overline A$ and $\overline B$.

**Step 2.** Third NOR: $Y=\overline{\overline A+\overline B}$.

**Step 3.** Break the bar: $Y=A\cdot B$: AND.

**✅ Answer.** $A\cdot B$ (AND)

**🔍 Does it make sense?** $11$: $\overline{0+0}=1$; $10$: $\overline{0+1}=0$. ✓

**🩺 Where students slip.** OR.

</details>

---

<a id="a5"></a>
### A5 · Ten times the current

![A5 Ten times the current](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

$I=I_0e^{\frac{V}{26\text{ mV}}}$. How much more voltage for ten times the current? And for a thousand times?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** The current of a diode grows enormously with small steps.

**2. What do the words tell me?**

- "ten times" → ratio, $I_0$ drops out

**3. What do I want, and what is my plan?**

- I want: Extra voltage.
- **My strategy:** Logarithm of the ratio × $26$ mV.

**4. Which idea, and why?** Factors of $I$ become **sums** of $V$.

📖 **Not clear yet? Read:** [Lesson 5: A one-way street](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** $\ln10=2.30$.

**Step 1.** $\dfrac{I_2}{I_1}=e^{\Delta V/26\text{ mV}}=10$.

**Step 2.** $\Delta V=26\cdot\ln10=26\cdot2.30=60$ mV.

**Step 3.** $1000=10^3$: $3\cdot60=180$ mV.

**✅ Answer.** $60$ mV; $180$ mV

**🔍 Does it make sense?** $3\cdot60=180$. ✓

**🩺 Where students slip.** Ten times the voltage.

</details>

---

<a id="a6"></a>
### A6 · Emitter circuit

![A6 Emitter circuit](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

Transistor with $\beta=100$, input resistance $1\ \mathrm{k\Omega}$, $R_C=2\ \mathrm{k\Omega}$. Voltage gain? Output for $10$ mV input?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** A small base current steers a large one.

**2. What do the words tell me?**

- $\beta$, two resistances → voltage gain

**3. What do I want, and what is my plan?**

- I want: Gain and output.
- **My strategy:** Current gain × ratio of resistances.

**4. Which idea, and why?** $\Delta V_{out}=\Delta I_CR_C$, $\Delta V_{in}=\Delta I_BR_{in}$.

📖 **Not clear yet? Read:** [Lesson 12: Cut, hold and amplify](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** $\beta\frac{R_C}{R_{in}}$.

**Step 1.** $\Delta I_B=\dfrac{10\text{ mV}}{1\text{ k}\Omega}=10\ \mu\mathrm A$.

**Step 2.** $\Delta I_C=\beta\thinspace \Delta I_B=1$ mA.

**Step 3.** $\Delta V_C=1\text{ mA}\cdot2\text{ k}\Omega=2$ V: gain $200$.

**Step 4.** More $I_C$ means less output voltage: upside down.

**✅ Answer.** $200$; $2$ V, upside down

**🔍 Does it make sense?** $10$ mV: $10$ µA → $1$ mA → $2$ V. ✓

**🩺 Where students slip.** $100$.

</details>

---

<a id="a7"></a>
### A7 · Three currents

![A7 Three currents](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

$\alpha=0.98$, $I_E=2$ mA. $I_C$, $I_B$, $\beta$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** The emitter current splits into a large and a tiny part.

**2. What do the words tell me?**

- $\alpha$ → part that reaches the collector

**3. What do I want, and what is my plan?**

- I want: Two currents, $\beta$.
- **My strategy:** $\alpha I_E$, rest, ratio.

**4. Which idea, and why?** Nothing is lost: $I_E=I_B+I_C$.

📖 **Not clear yet? Read:** [Lesson 12: Cut, hold and amplify](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** $I_C=\alpha I_E$.

**Step 1.** $I_C=0.98\cdot2=1.96$ mA.

**Step 2.** $I_B=I_E-I_C=0.04$ mA.

**Step 3.** $\beta=\dfrac{I_C}{I_B}=49$.

**✅ Answer.** $1.96$ mA; $40\ \mu\mathrm A$; $49$

**🔍 Does it make sense?** $\dfrac{1.96}{0.04}=49$. ✓

**🩺 Where students slip.** $\beta=0.98$.

</details>

---

<a id="a8"></a>
### A8 · Cut off

![A8 Cut off](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

$V_{in}=10\sin\omega t$ goes over a resistor to the output. From the output a silicon diode leads (arrow away) to a $3$ V battery to earth. Range of the output?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** The diode opens at a certain height and holds the output.

**2. What do the words tell me?**

- battery $3$ V + silicon → switching point

**3. What do I want, and what is my plan?**

- I want: Range of the output.
- **My strategy:** When is the diode on? Output in both cases.

**4. Which idea, and why?** One diode cuts only **one** side.

📖 **Not clear yet? Read:** [Lesson 12: Cut, hold and amplify](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Diode on: output fixed.

**Step 1.** On above $3.7$ V. Below: no current, output = input.

**✅ Answer.** from $-10$ V to $3.7$ V

**🔍 Does it make sense?** $3+0.7=3.7$. ✓

**🩺 Where students slip.** $\pm3.7$ V.

</details>

---

<a id="a9"></a>
### A9 · Charging a battery

![A9 Charging a battery](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

$10\sin\omega t$ charges a $5$ V battery over an ideal diode and a resistor. During which part of the period does current flow?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** The source must first beat the battery.

**2. What do the words tell me?**

- "which part of the period" → inequality with a sine

**3. What do I want, and what is my plan?**

- I want: Share of the time.
- **My strategy:** Two border angles, difference by $360°$.

**4. Which idea, and why?** Current flows only if the source is **higher**.

📖 **Not clear yet? Read:** [Lesson 12: Cut, hold and amplify](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** $10\sin\omega t\gt5$.

**Step 1.** Current flows only while $10\sin\omega t\gt5$: $\sin\omega t\gt\dfrac12$.

**Step 2.** That is from $30°$ to $150°$: $120°$.

**Step 3.** $\dfrac{120}{360}=\dfrac13$ of the period.

**✅ Answer.** $\frac13$

**🔍 Does it make sense?** $\dfrac{120}{360}=\dfrac13$. ✓

**🩺 Where students slip.** $\frac12$.

</details>

---

<a id="a10"></a>
### A10 · Which side is wider?

![A10 Which side is wider?](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

The n-side has $4$ times as many foreign atoms as the p-side. Ratio of the layer widths $d_p:d_n$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** Carriers meet and vanish; bare ions stay on both sides.

**2. What do the words tell me?**

- "$4$ times as many" → charge per length

**3. What do I want, and what is my plan?**

- I want: Ratio of the widths.
- **My strategy:** Equal charges: density × width.

**4. Which idea, and why?** The layer as a whole is **neutral**.

📖 **Not clear yet? Read:** [Lesson 4: Where p meets n](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Equal bare charges.

**Step 1.** The layer as a whole is neutral: the bare charge on both sides is equal.

**Step 2.** $N_Ad_p=N_Dd_n$.

**Step 3.** $\dfrac{d_p}{d_n}=\dfrac{N_D}{N_A}=4$.

**✅ Answer.** $4:1$

**🔍 Does it make sense?** $1\cdot4=4\cdot1$. ✓

**🩺 Where students slip.** $1:4$.

</details>

---

<a id="a11"></a>
### A11 · Peak and strain

![A11 Peak and strain](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

Half-wave rectifier with capacitor (no load), input peak $10$ V, ideal. Output? Largest reverse voltage at the diode?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

What does the capacitor do after the first peak, if nothing takes its charge?

📖 **Not clear yet? Read:** [Lesson 12: Cut, hold and amplify](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Output = peak; then look at the moment of the lowest input.

> **Key idea.** The capacitor keeps the peak.

**Step 1.** The capacitor is charged to the peak and nobody takes the charge: $10$ V.

**Step 2.** When the input is at $-10$ V, the other side of the diode is still at $+10$ V.

**Step 3.** Reverse voltage $10-(-10)=20$ V.

**✅ Answer.** $10$ V; $20$ V

**🔍 Does it make sense?** $10-(-10)=20$. ✓

**🩺 Where students slip.** $10$ V.

</details>

---

<a id="a12"></a>
### A12 · Worst conductor

![A12 Worst conductor](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

A material has $n_i$, $\mu_e$, $\mu_h$. For which $n_e$ is the conductivity smallest? How large is it?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

If $n_e$ grows, what happens to $n_h$? One part grows, one falls.

📖 **Not clear yet? Read:** [Lesson 3: How well does it conduct?](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** $\sigma$ with $n_e$ alone, smallest sum of two parts.

> **Key idea.** $\sigma=e\left(n_e\mu_e+\frac{n_i^2}{n_e}\mu_h\right)$.

**Step 1.** The product of the two parts $n_e\mu_e$ and $\dfrac{n_i^2}{n_e}\mu_h$ is constant. Then their sum is smallest when they are equal.

**Step 2.** $n_e^2=n_i^2\dfrac{\mu_h}{\mu_e}$.

**Step 3.** Put in: $\sigma=2en_i\sqrt{\mu_e\mu_h}$.

**✅ Answer.** $n_e=n_i\sqrt{\frac{\mu_h}{\mu_e}}$; $\sigma=2en_i\sqrt{\mu_e\mu_h}$

**🔍 Does it make sense?** $\mu_e=\mu_h$: $n_e=n_i$. ✓

**🩺 Where students slip.** $n_e=n_i$.

</details>

---

<a id="a13"></a>
### A13 · Depends on the direction

![A13 Depends on the direction](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

Between $A$ and $B$: $4\ \Omega$ in parallel with an ideal diode (arrow from $A$ to $B$) in series with $4\ \Omega$. Resistance if (a) $A$ is higher, (b) $B$ is higher?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

What does the diode do in case (a), what in case (b)?

📖 **Not clear yet? Read:** [Lesson 6: Diodes in a circuit](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Draw both cases and calculate each.

> **Key idea.** On or off.

**Step 1.** (a) Current from $A$ to $B$: the diode is on, a wire: $4\parallel4=2\ \Omega$.

**Step 2.** (b) From $B$ to $A$: the diode is off, its branch is open: only $4\ \Omega$.

**✅ Answer.** $2\ \Omega$; $4\ \Omega$

**🔍 Does it make sense?** $\dfrac{4\cdot4}8=2$. ✓

**🩺 Where students slip.** Always $2\ \Omega$.

</details>

---

<a id="a14"></a>
### A14 · Bars over bars

![A14 Bars over bars](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

Simplify $Y=\overline{\overline{A+B}+\overline{A\cdot B}}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Which rule changes a long bar over a sum?

📖 **Not clear yet? Read:** [Lesson 11: Break the bar](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Break the bar, double bars vanish, then multiply out.

> **Key idea.** Break the long bar.

**Step 1.** Break the long bar: $Y=\overline{\overline{A+B}}\cdot\overline{\overline{A\cdot B}}=(A+B)\cdot(A\cdot B)$.

**Step 2.** If $A\cdot B=1$, then $A+B=1$, too.

**Step 3.** So $Y=A\cdot B$.

**✅ Answer.** $A\cdot B$

**🔍 Does it make sense?** $10$: $\overline{0+1}=0$; $11$: $\overline{0+0}=1$. ✓

**🩺 Where students slip.** XOR.

</details>

---

<a id="a15"></a>
### A15 · Both sides

![A15 Both sides](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

Two silicon Zeners ($5$ V) in series, back to back, lie across the output. The input is $20\sin\omega t$ over a resistor. Output range? One Zener alone?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

For each half of the wave: which Zener is forward, which one is reverse?

📖 **Not clear yet? Read:** [Lesson 12: Cut, hold and amplify](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Add the two voltages for each half; then one alone.

> **Key idea.** One is forward, the other one breaks down.

**Step 1.** Positive half: one Zener is forward ($0.7$ V), the other breaks down ($5$ V): $5.7$ V.

**Step 2.** Negative half: the roles change: $-5.7$ V.

**Step 3.** One Zener alone: it holds $5$ V in reverse, and only $0.7$ V forward.

**✅ Answer.** $\pm5.7$ V; from $-0.7$ to $5$ V

**🔍 Does it make sense?** Symmetric circuit, symmetric output. ✓

**🩺 Where students slip.** $\pm5$ V.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
