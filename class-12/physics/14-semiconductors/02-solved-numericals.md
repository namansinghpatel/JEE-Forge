# Semiconductor Electronics — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $E_g$ = band gap, $n_i$ = carriers in the pure material, $n_e,n_h$ = electrons and holes per $\mathrm{m^3}$, $V_m$ = peak voltage. Diode drop: Si $0.7$ V, Ge $0.3$ V, ideal $0$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Longest wave · [B2](#b2) Which type? · [B3](#b3) One in a million · [B4](#b4) Can it see? · [B5](#b5) Red LED · [B6](#b6) Hum · [B7](#b7) Forward · [B8](#b8) Turned around · [B9](#b9) Field in the layer · [B10](#b10) First regulator · [B11](#b11) One line of the table · [B12](#b12) Joined inputs · [B13](#b13) Dynamic resistance · [B14](#b14) Mean value · [B15](#b15) Pure germanium

**🟡 Medium** — [M1](#m1) Two branches · [M2](#m2) Boron · [M3](#m3) Heat it · [M4](#m4) Smallest load · [M5](#m5) Do not burn it · [M6](#m6) Electrons and holes share · [M7](#m7) Diodes make a gate · [M8](#m8) Shorten · [M9](#m9) Four NANDs · [M10](#m10) Two diodes side by side · [M11](#m11) One behind the other · [M12](#m12) From the mains · [M13](#m13) How good is the cell? · [M14](#m14) Bridge of silicon · [M15](#m15) How often one?

**🔴 Advanced** — [A1](#a1) Input swings · [A2](#a2) Real resistance · [A3](#a3) Who wins? · [A4](#a4) Only NOR · [A5](#a5) Ten times the current · [A6](#a6) Emitter circuit · [A7](#a7) Three currents · [A8](#a8) Cut off · [A9](#a9) Charging a battery · [A10](#a10) Which side is wider? · [A11](#a11) Peak and strain · [A12](#a12) Worst conductor · [A13](#a13) Depends on the direction · [A14](#a14) Bars over bars · [A15](#a15) Both sides

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Longest wave

![B1 Longest wave](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Longest wavelength that lifts electrons over the gap: silicon ($1.1$ eV), germanium ($0.7$ eV)?

**Step 1.** $\frac{1240}{E_g}$.

**✅ Answer.** $1130$ nm; $1770$ nm

</details>

---

<a id="b2"></a>
### B2 · Which type?

![B2 Which type?](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Silicon with (a) phosphorus, (b) boron, (c) arsenic, (d) indium: n or p?

**Step 1.** $5$ or $3$ outer electrons.

**✅ Answer.** n, p, n, p

</details>

---

<a id="b3"></a>
### B3 · One in a million

![B3 One in a million](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Silicon ($5\times10^{28}$ atoms per $\mathrm{m^3}$, $n_i=1.5\times10^{16}$) gets $1$ arsenic atom per million. $n_e$, $n_h$?

**Step 1.** $n_e=5\times10^{22}$; $n_h=\frac{n_i^2}{n_e}$.

**✅ Answer.** $5\times10^{22}$; $4.5\times10^9\ \mathrm{m^{-3}}$

</details>

---

<a id="b4"></a>
### B4 · Can it see?

![B4 Can it see?](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A photodiode has a gap of $2.8$ eV. Does it see light of $6000$ nm?

**Step 1.** $\frac{1240}{6000}=0.21$ eV.

**✅ Answer.** no

</details>

---

<a id="b5"></a>
### B5 · Red LED

![B5 Red LED](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Gap of an LED: $1.9$ eV. Wavelength?

**Step 1.** $\frac{1240}{1.9}$.

**✅ Answer.** $653$ nm (red)

</details>

---

<a id="b6"></a>
### B6 · Hum

![B6 Hum](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $50$ Hz go into a half-wave and into a full-wave rectifier. Output frequencies?

**Step 1.** One or two bumps per period.

**✅ Answer.** $50$ Hz; $100$ Hz

</details>

---

<a id="b7"></a>
### B7 · Forward

![B7 Forward](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $5$ V, silicon diode forward, $200\ \Omega$ in series. Current?

**Step 1.** $\frac{5-0.7}{200}$.

**✅ Answer.** $21.5$ mA

</details>

---

<a id="b8"></a>
### B8 · Turned around

![B8 Turned around](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The same with the diode turned around?

**Step 1.** Only some $\mu\mathrm A$.

**✅ Answer.** about $0$; the diode has the whole $5$ V

</details>

---

<a id="b9"></a>
### B9 · Field in the layer

![B9 Field in the layer](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Barrier $0.5$ V, layer $5\times10^{-7}$ m. Mean field? Direction?

**Step 1.** $\frac Vd$.

**✅ Answer.** $10^6$ V/m; from n to p

</details>

---

<a id="b10"></a>
### B10 · First regulator

![B10 First regulator](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $20$ V, $R_s=500\ \Omega$, Zener $8$ V, load $1\ \mathrm{k\Omega}$. Currents?

**Step 1.** $\frac{12}{500}=24$ mA; $\frac8{1000}=8$ mA.

**✅ Answer.** total $24$, load $8$, Zener $16$ mA

</details>

---

<a id="b11"></a>
### B11 · One line of the table

![B11 One line of the table](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $A=1$, $B=0$. Output of AND, OR, NAND, NOR, XOR?

**Step 1.** Read the words.

**✅ Answer.** $0,1,1,0,1$

</details>

---

<a id="b12"></a>
### B12 · Joined inputs

![B12 Joined inputs](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Both inputs of a NAND are joined. Which gate is it? And with NOR?

**Step 1.** $\overline{A\cdot A}$; $\overline{A+A}$.

**✅ Answer.** NOT; NOT

</details>

---

<a id="b13"></a>
### B13 · Dynamic resistance

![B13 Dynamic resistance](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** From $0.70$ V, $10$ mA to $0.75$ V, $20$ mA. Dynamic resistance? Static resistance at $0.70$ V?

**Step 1.** $\frac{0.05}{0.01}$; $\frac{0.70}{0.01}$.

**✅ Answer.** $5\ \Omega$; $70\ \Omega$

</details>

---

<a id="b14"></a>
### B14 · Mean value

![B14 Mean value](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Peak $10$ V, ideal diodes. Mean output of half-wave and full-wave rectifier?

**Step 1.** $\frac{10}\pi$; $\frac{20}\pi$.

**✅ Answer.** $3.18$ V; $6.37$ V

</details>

---

<a id="b15"></a>
### B15 · Pure germanium

![B15 Pure germanium](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $n_i=2.4\times10^{19}\ \mathrm{m^{-3}}$, $\mu_e=0.39$, $\mu_h=0.19\ \mathrm{m^2/Vs}$. $\sigma$ and $\rho$?

**Step 1.** $1.6\times10^{-19}\cdot2.4\times10^{19}\cdot0.58$.

**✅ Answer.** $2.2$ S/m; $0.45\ \Omega$ m

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Two branches

![M1 Two branches](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $10$ V and $100\ \Omega$ feed two branches side by side: ideal diode forward with $100\ \Omega$; ideal diode reverse with $100\ \Omega$. Total current?

> [!TIP]
> 🧭 **Think first.** Cut the second branch out.

**Step 1.** $\frac{10}{200}$.

**✅ Answer.** $50$ mA

> [!WARNING]
> **Trap.** $\frac{10}{150}=67$ mA.

</details>

---

<a id="m2"></a>
### M2 · Boron

![M2 Boron](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Silicon ($n_i=1.5\times10^{16}$) with $4.5\times10^{22}$ boron atoms per $\mathrm{m^3}$. $n_h$, $n_e$, type?

> [!TIP]
> 🧭 **Think first.** $n_en_h=n_i^2$.

**Step 1.** $\frac{2.25\times10^{32}}{4.5\times10^{22}}$.

**✅ Answer.** $4.5\times10^{22}$; $5\times10^9$; p

> [!WARNING]
> **Trap.** $n_e=n_i$.

</details>

---

<a id="m3"></a>
### M3 · Heat it

![M3 Heat it](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Gap $1.2$ eV. How many times more carriers has the pure material at $600$ K than at $300$ K? (Only the exponential, $k=8.62\times10^{-5}$ eV/K)

> [!TIP]
> 🧭 **Think first.** $e^{\frac{E_g}{2k}\left(\frac1{300}-\frac1{600}\right)}$.

**Step 1.** $\frac{1.2}{2\cdot8.62\times10^{-5}\cdot600}=11.6$.

**✅ Answer.** $1.1\times10^5$

> [!WARNING]
> **Trap.** Twice.

</details>

---

<a id="m4"></a>
### M4 · Smallest load

![M4 Smallest load](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $15$ V, $R_s=300\ \Omega$, Zener $6$ V. Smallest load resistance so that the output stays $6$ V?

> [!TIP]
> 🧭 **Think first.** Border: $I_Z=0$.

**Step 1.** $\frac9{300}=30$ mA; $\frac6{0.03}$.

**✅ Answer.** $200\ \Omega$

> [!WARNING]
> **Trap.** Any load.

</details>

---

<a id="m5"></a>
### M5 · Do not burn it

![M5 Do not burn it](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Zener $10$ V, $1$ W, on a $30$ V source. Smallest $R_s$ (the load may be missing)?

> [!TIP]
> 🧭 **Think first.** $I_{max}=\frac PV$.

**Step 1.** $100$ mA; $\frac{20}{0.1}$.

**✅ Answer.** $200\ \Omega$

> [!WARNING]
> **Trap.** $\frac{30}{0.1}$.

</details>

---

<a id="m6"></a>
### M6 · Electrons and holes share

![M6 Electrons and holes share](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In a semiconductor $n_e:n_h=7:5$ and the currents $I_e:I_h=7:4$. Ratio of the drift speeds?

> [!TIP]
> 🧭 **Think first.** $I\propto nv$.

**Step 1.** $\frac74\cdot\frac57$.

**✅ Answer.** $5:4$

> [!WARNING]
> **Trap.** $7:4$.

</details>

---

<a id="m7"></a>
### M7 · Diodes make a gate

![M7 Diodes make a gate](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Inputs $A,B$ ($0$ or $5$ V) go through a diode each (arrow away from the input) to one point; from there a resistor to earth. Which gate?

> [!TIP]
> 🧭 **Think first.** One high input is enough.

**Step 1.** The point is high ($4.3$ V) if $A$ or $B$ is high.

**✅ Answer.** OR

> [!WARNING]
> **Trap.** AND.

</details>

---

<a id="m8"></a>
### M8 · Shorten

![M8 Shorten](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Simplify (a) $A\cdot B+A\cdot\overline B$; (b) $\overline{\overline A\cdot\overline B}$; (c) $A+\overline A\cdot B$.

> [!TIP]
> 🧭 **Think first.** $B+\overline B=1$; De Morgan.

**Step 1.** (c) false only if $A=0$ and $B=0$.

**✅ Answer.** $A$; $A+B$; $A+B$

> [!WARNING]
> **Trap.** (b) $A\cdot B$.

</details>

---

<a id="m9"></a>
### M9 · Four NANDs

![M9 Four NANDs](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $C=\overline{A\cdot B}$, $D=\overline{A\cdot C}$, $E=\overline{B\cdot C}$, $Y=\overline{D\cdot E}$. Which gate?

> [!TIP]
> 🧭 **Think first.** Try all four inputs.

**Step 1.** $00$: $C=1,D=E=1$: $0$. $10$: $C=1,D=0$: $1$. $11$: $C=0,D=E=1$: $0$.

**✅ Answer.** XOR

> [!WARNING]
> **Trap.** NAND.

</details>

---

<a id="m10"></a>
### M10 · Two diodes side by side

![M10 Two diodes side by side](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Silicon ($0.7$ V) and germanium ($0.3$ V) diode in parallel, both forward, $12$ V, $5\ \mathrm{k\Omega}$ in series. Current? Through which one?

> [!TIP]
> 🧭 **Think first.** The smaller voltage wins.

**Step 1.** Germanium holds $0.3$ V: too little for silicon.

**✅ Answer.** $2.34$ mA, all through germanium

> [!WARNING]
> **Trap.** Half and half.

</details>

---

<a id="m11"></a>
### M11 · One behind the other

![M11 One behind the other](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The same diodes in series, both forward, $12$ V, $5.5\ \mathrm{k\Omega}$?

> [!TIP]
> 🧭 **Think first.** Drops add.

**Step 1.** $\frac{12-1.0}{5500}$.

**✅ Answer.** $2.0$ mA

> [!WARNING]
> **Trap.** $\frac{12-0.7}{5500}$.

</details>

---

<a id="m12"></a>
### M12 · From the mains

![M12 From the mains](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $230$ V, transformer $10:1$, half-wave rectifier (ideal). Peak and mean output?

> [!TIP]
> 🧭 **Think first.** $230$ V is the rms value.

**Step 1.** $23\sqrt2$; divided by $\pi$.

**✅ Answer.** $32.5$ V; $10.4$ V

> [!WARNING]
> **Trap.** Peak $23$ V.

</details>

---

<a id="m13"></a>
### M13 · How good is the cell?

![M13 How good is the cell?](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Solar cell of $1\ \mathrm{cm^2}$ in light of $100\ \mathrm{mW/cm^2}$: open $0.5$ V, short-circuited $30$ mA, best point $0.4$ V and $25$ mA. Efficiency?

> [!TIP]
> 🧭 **Think first.** Best point, not the ends.

**Step 1.** $0.4\cdot25=10$ mW.

**✅ Answer.** $10\%$

> [!WARNING]
> **Trap.** $0.5\cdot30=15$ mW.

</details>

---

<a id="m14"></a>
### M14 · Bridge of silicon

![M14 Bridge of silicon](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Input peak $10$ V, bridge with silicon diodes. Peak output? How many diodes conduct at a time?

> [!TIP]
> 🧭 **Think first.** In and out: two diodes.

**Step 1.** $10-1.4$.

**✅ Answer.** $8.6$ V; $2$

> [!WARNING]
> **Trap.** $9.3$ V.

</details>

---

<a id="m15"></a>
### M15 · How often one?

![M15 How often one?](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $Y=(A+B)\cdot\overline C$. For how many of the $8$ inputs is $Y=1$?

> [!TIP]
> 🧭 **Think first.** $C=0$ and not both $0$.

**Step 1.** $3$ choices for $A,B$.

**✅ Answer.** $3$

> [!WARNING]
> **Trap.** $6$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Input swings

![A1 Input swings](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Zener $6$ V, $R_s=100\ \Omega$, load $300\ \Omega$; the input goes from $10$ V to $16$ V. Smallest and largest Zener current? Largest power in the Zener?

> [!TIP]
> 🧭 **Think first.** $I_L$ is fixed.

**Step 1.** $I_L=20$ mA. Total $40$ to $100$ mA.

**✅ Answer.** $20$ mA; $80$ mA; $0.48$ W

> [!WARNING]
> **Trap.** $I_L$ also swings.

</details>

---

<a id="a2"></a>
### A2 · Real resistance

![A2 Real resistance](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $6$ V and $100\ \Omega$ feed two branches: $D_1$ forward with $150\ \Omega$; $D_2$ reverse with $100\ \Omega$. Each diode has $50\ \Omega$ forward and $\infty$ backwards. Current?

> [!TIP]
> 🧭 **Think first.** One branch is open.

**Step 1.** $100+150+50=300\ \Omega$.

**✅ Answer.** $20$ mA

> [!WARNING]
> **Trap.** Both branches.

</details>

---

<a id="a3"></a>
### A3 · Who wins?

![A3 Who wins?](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** From $+10$ V a $1\ \mathrm{k\Omega}$ resistor leads to a point $X$. From $X$ one ideal diode leads to a $4$ V source, another one to a $6$ V source (arrows away from $X$). Potential of $X$, currents?

> [!TIP]
> 🧭 **Think first.** Assume both on: impossible.

**Step 1.** The $4$ V path holds $X$ at $4$ V. Then the other one has $4\lt6$: off.

**✅ Answer.** $4$ V; $6$ mA; $0$

> [!WARNING]
> **Trap.** $X=5$ V.

</details>

---

<a id="a4"></a>
### A4 · Only NOR

![A4 Only NOR](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\overline A$ and $\overline B$ are made with one NOR each and go into a third NOR. $Y$?

> [!TIP]
> 🧭 **Think first.** $\overline{\overline A+\overline B}$.

**Step 1.** De Morgan.

**✅ Answer.** $A\cdot B$ (AND)

> [!WARNING]
> **Trap.** OR.

</details>

---

<a id="a5"></a>
### A5 · Ten times the current

![A5 Ten times the current](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $I=I_0e^{\frac{V}{26\text{ mV}}}$. How much more voltage for ten times the current? And for a thousand times?

> [!TIP]
> 🧭 **Think first.** $\ln10=2.30$.

**Step 1.** $26\cdot2.30$.

**✅ Answer.** $60$ mV; $180$ mV

> [!WARNING]
> **Trap.** Ten times the voltage.

</details>

---

<a id="a6"></a>
### A6 · Emitter circuit

![A6 Emitter circuit](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Transistor with $\beta=100$, input resistance $1\ \mathrm{k\Omega}$, $R_C=2\ \mathrm{k\Omega}$. Voltage gain? Output for $10$ mV input?

> [!TIP]
> 🧭 **Think first.** $\beta\frac{R_C}{R_{in}}$.

**Step 1.** $100\cdot2$.

**✅ Answer.** $200$; $2$ V, upside down

> [!WARNING]
> **Trap.** $100$.

</details>

---

<a id="a7"></a>
### A7 · Three currents

![A7 Three currents](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $\alpha=0.98$, $I_E=2$ mA. $I_C$, $I_B$, $\beta$?

> [!TIP]
> 🧭 **Think first.** $I_C=\alpha I_E$.

**Step 1.** $1.96$; $0.04$; $\frac{0.98}{0.02}$.

**✅ Answer.** $1.96$ mA; $40\ \mu\mathrm A$; $49$

> [!WARNING]
> **Trap.** $\beta=0.98$.

</details>

---

<a id="a8"></a>
### A8 · Cut off

![A8 Cut off](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $V_{in}=10\sin\omega t$ goes over a resistor to the output. From the output a silicon diode leads (arrow away) to a $3$ V battery to earth. Range of the output?

> [!TIP]
> 🧭 **Think first.** Diode on: output fixed.

**Step 1.** On above $3.7$ V. Below: no current, output = input.

**✅ Answer.** from $-10$ V to $3.7$ V

> [!WARNING]
> **Trap.** $\pm3.7$ V.

</details>

---

<a id="a9"></a>
### A9 · Charging a battery

![A9 Charging a battery](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $10\sin\omega t$ charges a $5$ V battery over an ideal diode and a resistor. During which part of the period does current flow?

> [!TIP]
> 🧭 **Think first.** $10\sin\omega t\gt5$.

**Step 1.** From $30^\circ$ to $150^\circ$.

**✅ Answer.** $\frac13$

> [!WARNING]
> **Trap.** $\frac12$.

</details>

---

<a id="a10"></a>
### A10 · Which side is wider?

![A10 Which side is wider?](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The n-side has $4$ times as many foreign atoms as the p-side. Ratio of the layer widths $d_p:d_n$?

> [!TIP]
> 🧭 **Think first.** Equal bare charges.

**Step 1.** $N_Ad_p=N_Dd_n$.

**✅ Answer.** $4:1$

> [!WARNING]
> **Trap.** $1:4$.

</details>

---

<a id="a11"></a>
### A11 · Peak and strain

![A11 Peak and strain](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Half-wave rectifier with capacitor (no load), input peak $10$ V, ideal. Output? Largest reverse voltage at the diode?

> [!TIP]
> 🧭 **Think first.** The capacitor keeps the peak.

**Step 1.** Input $-10$ V, capacitor $+10$ V.

**✅ Answer.** $10$ V; $20$ V

> [!WARNING]
> **Trap.** $10$ V.

</details>

---

<a id="a12"></a>
### A12 · Worst conductor

![A12 Worst conductor](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A material has $n_i$, $\mu_e$, $\mu_h$. For which $n_e$ is the conductivity smallest? How large is it?

> [!TIP]
> 🧭 **Think first.** $\sigma=e\left(n_e\mu_e+\frac{n_i^2}{n_e}\mu_h\right)$.

**Step 1.** Both parts equal.

**✅ Answer.** $n_e=n_i\sqrt{\frac{\mu_h}{\mu_e}}$; $\sigma=2en_i\sqrt{\mu_e\mu_h}$

> [!WARNING]
> **Trap.** $n_e=n_i$.

</details>

---

<a id="a13"></a>
### A13 · Depends on the direction

![A13 Depends on the direction](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Between $A$ and $B$: $4\ \Omega$ in parallel with an ideal diode (arrow from $A$ to $B$) in series with $4\ \Omega$. Resistance if (a) $A$ is higher, (b) $B$ is higher?

> [!TIP]
> 🧭 **Think first.** On or off.

**Step 1.** $4\parallel4$; only $4$.

**✅ Answer.** $2\ \Omega$; $4\ \Omega$

> [!WARNING]
> **Trap.** Always $2\ \Omega$.

</details>

---

<a id="a14"></a>
### A14 · Bars over bars

![A14 Bars over bars](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Simplify $Y=\overline{\overline{A+B}+\overline{A\cdot B}}$.

> [!TIP]
> 🧭 **Think first.** Break the long bar.

**Step 1.** $(A+B)\cdot(A\cdot B)$.

**✅ Answer.** $A\cdot B$

> [!WARNING]
> **Trap.** XOR.

</details>

---

<a id="a15"></a>
### A15 · Both sides

![A15 Both sides](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Two silicon Zeners ($5$ V) in series, back to back, lie across the output. The input is $20\sin\omega t$ over a resistor. Output range? One Zener alone?

> [!TIP]
> 🧭 **Think first.** One is forward, the other one breaks down.

**Step 1.** $5+0.7$.

**✅ Answer.** $\pm5.7$ V; from $-0.7$ to $5$ V

> [!WARNING]
> **Trap.** $\pm5$ V.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

<!--
TEMPLATE for each entry — copy below when adding one:

### Q1 · <short title> · <🟢/🟡/🔴> · <sub-topic>
> ❓ **Question.** <your question text, added YYYY-MM-DD>

> [!TIP]
> 🧭 **Strategy.** <how to approach>

**Steps.**
1. ...

**✅ Answer.** <boxed result>
-->

---

**Next:** [Practice Range →](./03-practice.md) · [Formula Sheet →](./05-formula-recap.md)
