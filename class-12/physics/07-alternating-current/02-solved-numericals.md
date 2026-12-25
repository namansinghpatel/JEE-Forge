# Alternating Current — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $V$, $I$ without index: rms values. $V_0$, $I_0$: peak. $v$, $i$: at a moment. $\varphi$: angle by which the voltage is ahead of the current. $\omega=2\pi f$. Coils, capacitors and transformers are ideal unless something else is given.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Mains · [B2](#b2) Read the formula · [B3](#b3) Bulb · [B4](#b4) Coil on AC · [B5](#b5) Capacitor on AC · [B6](#b6) Double frequency · [B7](#b7) Series circuit · [B8](#b8) Its power · [B9](#b9) Resonance · [B10](#b10) At resonance · [B11](#b11) Turns · [B12](#b12) Bell transformer · [B13](#b13) LC circuit · [B14](#b14) Mean value · [B15](#b15) DC and AC

**🟡 Medium** — [M1](#m1) Two tests · [M2](#m2) R and C · [M3](#m3) Three voltmeters · [M4](#m4) Lamp with a choke · [M5](#m5) Off and at resonance · [M6](#m6) Narrow band · [M7](#m7) Why high voltage? · [M8](#m8) Real transformer · [M9](#m9) AC on top of DC · [M10](#m10) How long? · [M11](#m11) Wattless · [M12](#m12) Twice the same current · [M13](#m13) Other shapes · [M14](#m14) Swinging charge · [M15](#m15) R and L in parallel

**🔴 Advanced** — [A1](#a1) Three branches · [A2](#a2) Two mixed branches · [A3](#a3) Help for a motor · [A4](#a4) AC and DC on a coil · [A5](#a5) Black box · [A6](#a6) Added capacitor · [A7](#a7) At resonance · [A8](#a8) Two capacitors · [A9](#a9) Largest capacitor voltage · [A10](#a10) Dying swing · [A11](#a11) Loudspeaker · [A12](#a12) Edges of the band · [A13](#a13) Turned by 45 degrees · [A14](#a14) Coil with resistance · [A15](#a15) Sum of sines

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Mains

![B1 Mains](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The mains have $220$ V, $50$ Hz. Find the peak voltage and the period.

**Step 1.** $220\sqrt2$; $\dfrac1{50}$ s.

**✅ Answer.** $311$ V; $20$ ms

</details>

---

<a id="b2"></a>
### B2 · Read the formula

![B2 Read the formula](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $i=10\sin(314t)$ (SI units). Find rms current and frequency.

**Step 1.** $\dfrac{10}{\sqrt2}$; $f=\dfrac{314}{2\pi}$.

**✅ Answer.** $7.1$ A; $50$ Hz

</details>

---

<a id="b3"></a>
### B3 · Bulb

![B3 Bulb](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A bulb is marked $100$ W, $220$ V. Find its resistance, the rms current and the peak voltage.

**Step 1.** $R=\dfrac{V^2}P$, $I=\dfrac PV$.

**✅ Answer.** $484\ \Omega$; $0.45$ A; $311$ V

</details>

---

<a id="b4"></a>
### B4 · Coil on AC

![B4 Coil on AC](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A pure coil of $25$ mH is joined to $220$ V, $50$ Hz. Find $X_L$ and the current.

**Step 1.** $2\pi\cdot50\cdot0.025$; $\dfrac{220}{7.85}$.

**✅ Answer.** $7.85\ \Omega$; $28$ A

</details>

---

<a id="b5"></a>
### B5 · Capacitor on AC

![B5 Capacitor on AC](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A capacitor of $15\ \mathrm{\mu F}$ is joined to $220$ V, $50$ Hz. Find $X_C$ and the current (rms and peak).

**Step 1.** $\dfrac1{2\pi\cdot50\cdot15\times10^{-6}}$; $\dfrac{220}{212}$.

**✅ Answer.** $212\ \Omega$; $1.04$ A; $1.47$ A

</details>

---

<a id="b6"></a>
### B6 · Double frequency

![B6 Double frequency](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** The frequency is doubled at the same voltage. What happens to the current in a pure coil, a pure capacitor, a resistor?

**Step 1.** $X_L$ doubles, $X_C$ halves.

**✅ Answer.** half; double; the same

</details>

---

<a id="b7"></a>
### B7 · Series circuit

![B7 Series circuit](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $R=30\ \Omega$, $X_L=80\ \Omega$, $X_C=40\ \Omega$ in series on $200$ V. Find $Z$ and $I$.

**Step 1.** $\sqrt{30^2+40^2}$.

**✅ Answer.** $50\ \Omega$; $4.0$ A

</details>

---

<a id="b8"></a>
### B8 · Its power

![B8 Its power](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find phase angle, power factor and power of this circuit.

**Step 1.** $\tan\varphi=\dfrac43$, $\cos\varphi=\dfrac{30}{50}$, $P=I^2R$.

**✅ Answer.** $53°$ (current behind); $0.60$; $480$ W

</details>

---

<a id="b9"></a>
### B9 · Resonance

![B9 Resonance](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $L=2.0$ H, $C=32\ \mathrm{\mu F}$, $R=10\ \Omega$ in series. Find $\omega_0$ and $Q$.

**Step 1.** $\dfrac1{\sqrt{64\times10^{-6}}}$; $\dfrac{\omega_0L}R$.

**✅ Answer.** $125$ rad/s; $25$

</details>

---

<a id="b10"></a>
### B10 · At resonance

![B10 At resonance](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $L=5.0$ H, $C=80\ \mathrm{\mu F}$, $R=40\ \Omega$ on $230$ V at resonance. Find the current and the voltage at the coil.

**Step 1.** $\omega_0=50$ rad/s, $I=\dfrac{230}{40}$.

**Step 2.** $V_L=I\omega_0L=5.75\cdot250$.

**✅ Answer.** $5.75$ A; $1.44$ kV

</details>

---

<a id="b11"></a>
### B11 · Turns

![B11 Turns](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A transformer makes $230$ V from $2300$ V. Its primary has $4000$ turns. How many has the secondary?

**Step 1.** $4000\cdot\dfrac{230}{2300}$.

**✅ Answer.** $400$

</details>

---

<a id="b12"></a>
### B12 · Bell transformer

![B12 Bell transformer](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** An ideal transformer makes $11$ V from $220$ V. The secondary gives $2.0$ A. Find the primary current.

**Step 1.** $220I_p=11\cdot2$.

**✅ Answer.** $0.10$ A

</details>

---

<a id="b13"></a>
### B13 · LC circuit

![B13 LC circuit](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A charged capacitor of $30\ \mathrm{\mu F}$ is joined to a coil of $27$ mH. Find $\omega_0$.

**Step 1.** $\dfrac1{\sqrt{27\times10^{-3}\cdot30\times10^{-6}}}$.

**✅ Answer.** $1.1\times10^3$ rad/s

</details>

---

<a id="b14"></a>
### B14 · Mean value

![B14 Mean value](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A sine current has the peak $5.0$ A. Find its mean over half a cycle and over a full cycle.

**Step 1.** $\dfrac2\pi\cdot5$.

**✅ Answer.** $3.2$ A; $0$

</details>

---

<a id="b15"></a>
### B15 · DC and AC

![B15 DC and AC](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A lamp is joined in series with (a) a capacitor, (b) a coil. Compare its light on DC and on AC of equal voltage.

**Step 1.** Capacitor: gap for DC. Coil: only its wire for DC, $X_L$ for AC.

**✅ Answer.** (a) dark on DC, shines on AC; (b) bright on DC, weaker on AC

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Two tests

![M1 Two tests](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A coil takes $3.0$ A from $12$ V DC and $2.4$ A from $12$ V, $50$ Hz AC. Find $R$ and $L$.

> [!TIP]
> 🧭 **Think first.** DC gives $R$, AC gives $Z$.

**Step 1.** $R=4\ \Omega$, $Z=5\ \Omega$, $X_L=3\ \Omega$.

**Step 2.** $L=\dfrac3{314}$.

**✅ Answer.** $4.0\ \Omega$; $9.5$ mH

> [!WARNING]
> **Trap.** $X_L=Z-R=1\ \Omega$.

</details>

---

<a id="m2"></a>
### M2 · R and C

![M2 R and C](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $200\ \Omega$ and $15\ \mathrm{\mu F}$ in series on $220$ V, $50$ Hz. Find the current and both voltages. Is their sum larger than $220$ V?

> [!TIP]
> 🧭 **Think first.** $X_C=212\ \Omega$.

**Step 1.** $Z=\sqrt{200^2+212^2}=292\ \Omega$.

**Step 2.** $V_R=151$ V, $V_C=160$ V, $\sqrt{151^2+160^2}=220$.

**✅ Answer.** $0.75$ A; $151$ V; $160$ V; yes, but they are $90°$ apart

> [!WARNING]
> **Trap.** Suspecting a mistake because $151+160\gt220$.

</details>

---

<a id="m3"></a>
### M3 · Three voltmeters

![M3 Three voltmeters](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** In a series LCR circuit the meters show $V_R=80$ V, $V_L=100$ V, $V_C=40$ V. Find the source voltage and the power factor.

> [!TIP]
> 🧭 **Think first.** $V_L-V_C$ first.

**Step 1.** $\sqrt{80^2+60^2}$; $\dfrac{80}{100}$.

**✅ Answer.** $100$ V; $0.80$

> [!WARNING]
> **Trap.** $220$ V.

</details>

---

<a id="m4"></a>
### M4 · Lamp with a choke

![M4 Lamp with a choke](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A lamp needs $80$ V and $10$ A. It shall run on $220$ V, $50$ Hz with a pure coil in series. Find $L$. What would a resistor instead waste?

> [!TIP]
> 🧭 **Think first.** $V_L=\sqrt{220^2-80^2}$.

**Step 1.** $V_L=205$ V, $X_L=20.5\ \Omega$, $L=\dfrac{20.5}{314}$.

**Step 2.** Resistor: $140\cdot10$.

**✅ Answer.** $65$ mH; $1.4$ kW

> [!WARNING]
> **Trap.** $V_L=140$ V.

</details>

---

<a id="m5"></a>
### M5 · Off and at resonance

![M5 Off and at resonance](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $R=3.0\ \Omega$, $L=25.5$ mH, $C=796\ \mathrm{\mu F}$ on $200$ V, $50$ Hz. Find $Z$ and $P$. Then the source is tuned to resonance: $f_0$ and $P$?

> [!TIP]
> 🧭 **Think first.** $X_L=8\ \Omega$, $X_C=4\ \Omega$.

**Step 1.** $Z=5\ \Omega$, $I=40$ A, $P=I^2\cdot3$.

**Step 2.** $f_0=\dfrac1{2\pi\sqrt{LC}}$, $P=\dfrac{200^2}3$.

**✅ Answer.** $5.0\ \Omega$; $4.8$ kW; $35$ Hz; $13$ kW

> [!WARNING]
> **Trap.** Keeping the old $X_L$ at the new frequency.

</details>

---

<a id="m6"></a>
### M6 · Narrow band

![M6 Narrow band](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A series circuit has $L=0.10$ H, $R=10\ \Omega$, $\omega_0=1000$ rad/s. Find $C$, $Q$ and the bandwidth $\Delta\omega$.

> [!TIP]
> 🧭 **Think first.** $\Delta\omega=\frac RL$.

**Step 1.** $C=\dfrac1{\omega_0^2L}$, $Q=\dfrac{100}{10}$.

**✅ Answer.** $10\ \mathrm{\mu F}$; $10$; $100$ rad/s

> [!WARNING]
> **Trap.** $\Delta\omega$ as the distance to **one** side.

</details>

---

<a id="m7"></a>
### M7 · Why high voltage?

![M7 Why high voltage?](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A plant sends $800$ kW through a line of $15\ \Omega$. Find the loss at $4000$ V and at $40{,}000$ V.

> [!TIP]
> 🧭 **Think first.** $I=\frac PV$, loss $I^2R$.

**Step 1.** $200$ A: $200^2\cdot15$.

**Step 2.** $20$ A: $400\cdot15$.

**✅ Answer.** $600$ kW; $6.0$ kW

> [!WARNING]
> **Trap.** Loss $=\frac{V^2}R$ with the voltage of the plant.

</details>

---

<a id="m8"></a>
### M8 · Real transformer

![M8 Real transformer](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A transformer with $80\%$ efficiency takes $5.0$ kW at $200$ V. Its secondary gives $250$ V. Find both currents.

> [!TIP]
> 🧭 **Think first.** $P_{out}=0.8P_{in}$.

**Step 1.** $\dfrac{5000}{200}$; $\dfrac{4000}{250}$.

**✅ Answer.** $25$ A; $16$ A

> [!WARNING]
> **Trap.** $I_s=\frac{200}{250}\cdot25=20$ A: that is for an ideal one.

</details>

---

<a id="m9"></a>
### M9 · AC on top of DC

![M9 AC on top of DC](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $i=3+4\sqrt2\sin\omega t$ (in A). Find the rms value and the heat in $2.0\ \Omega$ in $10$ s.

> [!TIP]
> 🧭 **Think first.** Squares add.

**Step 1.** $\sqrt{3^2+4^2}=5$; $5^2\cdot2\cdot10$.

**✅ Answer.** $5.0$ A; $500$ J

> [!WARNING]
> **Trap.** $3+4=7$ A.

</details>

---

<a id="m10"></a>
### M10 · How long?

![M10 How long?](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** How long after zero does a $50$ Hz current reach its rms value for the first time? And its peak?

> [!TIP]
> 🧭 **Think first.** $\sin\omega t=\frac1{\sqrt2}$.

**Step 1.** $\omega t=45°$: $\dfrac T8$. Peak: $\dfrac T4$.

**✅ Answer.** $2.5$ ms; $5.0$ ms

> [!WARNING]
> **Trap.** Half of the time to the peak because it is half of the height: it is not half of the height.

</details>

---

<a id="m11"></a>
### M11 · Wattless

![M11 Wattless](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A circuit takes $0.50$ A from $100$ V with $\varphi=60°$. Find the power, the working and the wattless part of the current.

> [!TIP]
> 🧭 **Think first.** $I\cos\varphi$, $I\sin\varphi$.

**Step 1.** $100\cdot0.5\cdot0.5$.

**✅ Answer.** $25$ W; $0.25$ A; $0.43$ A

> [!WARNING]
> **Trap.** $0.5=I_w+I_{wl}$ as numbers.

</details>

---

<a id="m12"></a>
### M12 · Twice the same current

![M12 Twice the same current](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A series LCR circuit has the same current at $400$ Hz and at $900$ Hz. Find $f_0$.

> [!TIP]
> 🧭 **Think first.** $X_L-X_C$ has opposite signs.

**Step 1.** $\omega_1L-\dfrac1{\omega_1C}=\dfrac1{\omega_2C}-\omega_2L$: $LC=\dfrac1{\omega_1\omega_2}$.

**✅ Answer.** $600$ Hz

> [!WARNING]
> **Trap.** $650$ Hz, the middle.

</details>

---

<a id="m13"></a>
### M13 · Other shapes

![M13 Other shapes](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the rms value of (a) a half-wave rectified sine with peak $10$ V, (b) a triangle wave with peak $10$ V.

> [!TIP]
> 🧭 **Think first.** Square, mean, root.

**Step 1.** (a) half of $\frac{V_0^2}2$. (b) mean of $x^2$ from $0$ to $1$ is $\frac13$.

**✅ Answer.** (a) $5.0$ V; (b) $5.8$ V

> [!WARNING]
> **Trap.** Dividing by $\sqrt2$ every time.

</details>

---

<a id="m14"></a>
### M14 · Swinging charge

![M14 Swinging charge](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A capacitor of $30\ \mathrm{\mu F}$ with $6.0$ mC is joined to a coil of $27$ mH. Find the energy, the greatest current, and when it is reached first.

> [!TIP]
> 🧭 **Think first.** $\frac{q_0^2}{2C}$, $\omega_0q_0$, $\frac T4$.

**Step 1.** $\dfrac{36\times10^{-6}}{60\times10^{-6}}$.

**Step 2.** $1.11\times10^3\cdot6\times10^{-3}$; $\dfrac{\pi}{2\omega_0}$.

**✅ Answer.** $0.60$ J; $6.7$ A; $1.4$ ms

> [!WARNING]
> **Trap.** $I_0=\frac{q_0}T$.

</details>

---

<a id="m15"></a>
### M15 · R and L in parallel

![M15 R and L in parallel](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** $R=40\ \Omega$ and $X_L=30\ \Omega$ in parallel on $120$ V. Find the current of the source, the impedance and the power factor.

> [!TIP]
> 🧭 **Think first.** Currents as arrows.

**Step 1.** $I_R=3$ A, $I_L=4$ A.

**Step 2.** $Z=\dfrac{120}5$, $\cos\varphi=\dfrac35$.

**✅ Answer.** $5.0$ A; $24\ \Omega$; $0.60$

> [!WARNING]
> **Trap.** $Z=\sqrt{40^2+30^2}$: that is for series.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Three branches

![A1 Three branches](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $R=40\ \Omega$, $X_L=30\ \Omega$, $X_C=60\ \Omega$ in parallel on $120$ V. Find the current of the source.

> [!TIP]
> 🧭 **Think first.** $I_L$ and $I_C$ are opposite.

**Step 1.** $3$ A, $4$ A, $2$ A.

**Step 2.** $\sqrt{3^2+(4-2)^2}$.

**✅ Answer.** $3.6$ A, behind the voltage

> [!WARNING]
> **Trap.** $9$ A.

</details>

---

<a id="a2"></a>
### A2 · Two mixed branches

![A2 Two mixed branches](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* On $100$ V lie in parallel: branch 1 with $R_1=6\ \Omega$ and $X_L=8\ \Omega$, branch 2 with $R_2=8\ \Omega$ and $X_C=6\ \Omega$. Find the current of the source and the power.

> [!TIP]
> 🧭 **Think first.** Working and wattless parts of each branch.

**Step 1.** $I_1=10$ A: $6$ working, $8$ behind. $I_2=10$ A: $8$ working, $6$ ahead.

**Step 2.** $\sqrt{14^2+2^2}$; $P=100\cdot14$.

**✅ Answer.** $14.1$ A; $1.4$ kW

> [!WARNING]
> **Trap.** Adding the impedances as resistors.

</details>

---

<a id="a3"></a>
### A3 · Help for a motor

![A3 Help for a motor](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A motor takes $3.0$ kW from $200$ V, $50$ Hz with power factor $0.60$. Which capacitor in parallel makes it $1$? Current in the line before and after?

> [!TIP]
> 🧭 **Think first.** The capacitor delivers $P\tan\varphi$.

**Step 1.** $3000\cdot\dfrac43=4000$ (volt-ampere, wattless).

**Step 2.** $C=\dfrac{4000}{314\cdot200^2}$.

**Step 3.** $I=\dfrac{3000}{200\cdot0.6}$, later $\dfrac{3000}{200}$.

**✅ Answer.** $318\ \mathrm{\mu F}$; $25$ A; $15$ A

> [!WARNING]
> **Trap.** Putting it in series: the motor would get another voltage.

</details>

---

<a id="a4"></a>
### A4 · AC and DC on a coil

![A4 AC and DC on a coil](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $v=10+20\sqrt2\sin\omega t$ (in V) lies on $R=10\ \Omega$ in series with a coil, $X_L=10\ \Omega$. Find the rms current and the power.

> [!TIP]
> 🧭 **Think first.** Two problems, one after the other.

**Step 1.** DC: $1$ A. AC: $\dfrac{20}{\sqrt{200}}=\sqrt2$ A.

**Step 2.** $I^2=1+2$.

**✅ Answer.** $1.7$ A; $30$ W

> [!WARNING]
> **Trap.** Using $Z$ for the direct part, too.

</details>

---

<a id="a5"></a>
### A5 · Black box

![A5 Black box](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $v=100\sin(100t)$ V drives $i=100\sin\left(100t+\frac\pi3\right)$ mA. Find the power, and what the box can contain ($R$ and one more, in series).

> [!TIP]
> 🧭 **Think first.** $\frac12V_0I_0\cos\varphi$; the current is ahead.

**Step 1.** $\frac12\cdot100\cdot0.1\cdot\frac12$.

**Step 2.** $Z=1000\ \Omega$: $R=500\ \Omega$, $X_C=866\ \Omega$, $C=\dfrac1{100\cdot866}$.

**✅ Answer.** $2.5$ W; $500\ \Omega$ with $11.5\ \mathrm{\mu F}$

> [!WARNING]
> **Trap.** $P=V_0I_0\cos\varphi$.

</details>

---

<a id="a6"></a>
### A6 · Added capacitor

![A6 Added capacitor](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A coil with power factor $0.60$ is on a fixed AC voltage. A capacitor in series brings the power factor to $1$. By which factor does the power grow?

> [!TIP]
> 🧭 **Think first.** $P=\frac{V^2}{Z^2}R$.

**Step 1.** $Z$ falls from $\dfrac R{0.6}$ to $R$: $\dfrac1{0.36}$.

**✅ Answer.** $2.8$

> [!WARNING]
> **Trap.** $\frac1{0.6}$.

</details>

---

<a id="a7"></a>
### A7 · At resonance

![A7 At resonance](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(More than one correct)* Series LCR at resonance. (A) The current is greatest. (B) $V_C$ can be larger than the source voltage. (C) The energy in coil and capacitor together is constant in time. (D) The bandwidth $\Delta\omega$ depends on $C$.

> [!TIP]
> 🧭 **Think first.** (C): write both energies.

**Step 1.** $\frac12LI_0^2\sin^2\omega t+\dfrac{I_0^2}{2\omega_0^2C}\cos^2\omega t=\frac12LI_0^2$, as $\dfrac1{\omega_0^2C}=L$.

**Step 2.** $\Delta\omega=\dfrac RL$.

**✅ Answer.** (A), (B), (C)

> [!WARNING]
> **Trap.** (D), because $Q$ contains $C$.

</details>

---

<a id="a8"></a>
### A8 · Two capacitors

![A8 Two capacitors](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A capacitor of $10\ \mathrm{\mu F}$ with $100$ V is joined through a coil of $20$ mH to an equal empty capacitor. Find the greatest current.

> [!TIP]
> 🧭 **Think first.** At that moment the coil has no voltage: both capacitors have $50$ V.

**Step 1.** Energy: $\frac12CV_0^2-2\cdot\frac12C\dfrac{V_0^2}4=\frac14CV_0^2=\frac12LI^2$.

**Step 2.** $I=V_0\sqrt{\dfrac C{2L}}$.

**✅ Answer.** $1.6$ A

> [!WARNING]
> **Trap.** All energy into the coil.

</details>

---

<a id="a9"></a>
### A9 · Largest capacitor voltage

![A9 Largest capacitor voltage](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $L=0.10$ H, $C=10\ \mathrm{\mu F}$, $R=100\ \Omega$ in series. At which $\omega$ is $V_C$ greatest?

> [!TIP]
> 🧭 **Think first.** $V_C\propto\frac1{\omega Z}$: smallest $\omega^2Z^2$.

**Step 1.** $\omega^2R^2+\left(\omega^2L-\dfrac1C\right)^2$: derivative in $\omega^2$ zero.

**Step 2.** $\omega^2=\omega_0^2-\dfrac{R^2}{2L^2}=10^6-5\times10^5$.

**✅ Answer.** $707$ rad/s

> [!WARNING]
> **Trap.** $\omega_0=1000$ rad/s: that is for the current.

</details>

---

<a id="a10"></a>
### A10 · Dying swing

![A10 Dying swing](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* An LC circuit has $L=0.20$ H and a small resistance of $2.0\ \Omega$. After which time is half of the energy gone?

> [!TIP]
> 🧭 **Think first.** Loss $I^2R$; on average half of the energy is in the coil.

**Step 1.** $\overline{\frac12Li^2}=\dfrac U2$, so $\overline{i^2}=\dfrac UL$.

**Step 2.** $\dfrac{dU}{dt}=-\dfrac RLU$: $t=\dfrac LR\ln2$.

**✅ Answer.** $69$ ms

> [!WARNING]
> **Trap.** $e^{-Rt/2L}$ for the energy: that is for the charge.

</details>

---

<a id="a11"></a>
### A11 · Loudspeaker

![A11 Loudspeaker](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A source of $40$ V with inner resistance $800\ \Omega$ feeds a loudspeaker of $8.0\ \Omega$ through an ideal transformer. Which turns ratio gives the most power, and how much?

> [!TIP]
> 🧭 **Think first.** The source sees $R\left(\frac{N_p}{N_s}\right)^2$.

**Step 1.** $800=8\cdot n^2$: $n=10$.

**Step 2.** $P=\dfrac{V^2}{4\cdot800}$.

**✅ Answer.** $10:1$; $0.50$ W

> [!WARNING]
> **Trap.** $n=100$.

</details>

---

<a id="a12"></a>
### A12 · Edges of the band

![A12 Edges of the band](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $L=0.50$ H, $C=20\ \mathrm{\mu F}$, $R=50\ \Omega$. Find the two $\omega$ with half of the greatest power.

> [!TIP]
> 🧭 **Think first.** $\omega L-\frac1{\omega C}=\pm R$.

**Step 1.** $\omega=\sqrt{\omega_0^2+\left(\dfrac R{2L}\right)^2}\pm\dfrac R{2L}$, $\omega_0^2=10^5$.

**Step 2.** $320.2\pm50$.

**✅ Answer.** $270$ and $370$ rad/s

> [!WARNING]
> **Trap.** $\omega_0\pm50$ is only a good estimate.

</details>

---

<a id="a13"></a>
### A13 · Turned by 45 degrees

![A13 Turned by 45 degrees](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $R=1.0\ \mathrm{k\Omega}$ and $C=0.10\ \mathrm{\mu F}$ in series. At which frequency is the voltage at $R$ $45°$ ahead of the source? Which part of the source voltage is it then?

> [!TIP]
> 🧭 **Think first.** $X_C=R$.

**Step 1.** $\omega=\dfrac1{RC}=10^4$ rad/s.

**Step 2.** $V_R=\dfrac V{\sqrt2}$.

**✅ Answer.** $1.6$ kHz; $71\%$

> [!WARNING]
> **Trap.** $50\%$.

</details>

---

<a id="a14"></a>
### A14 · Coil with resistance

![A14 Coil with resistance](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* $R=7.0\ \Omega$ and a real coil in series on $100$ V. Measured: $35$ V at $R$, $75$ V at the coil. Find resistance and reactance of the coil.

> [!TIP]
> 🧭 **Think first.** Two Pythagoras equations.

**Step 1.** $I=5$ A. $V_r^2+V_x^2=75^2$, $(35+V_r)^2+V_x^2=100^2$.

**Step 2.** Difference: $70V_r=10000-5625-1225$: $V_r=45$ V, $V_x=60$ V.

**✅ Answer.** $9.0\ \Omega$; $12\ \Omega$

> [!WARNING]
> **Trap.** Taking the coil as pure: $35^2+75^2\ne100^2$.

</details>

---

<a id="a15"></a>
### A15 · Sum of sines

![A15 Sum of sines](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Find the rms value of (a) $i=3\sin\omega t+4\sin\omega t$, (b) $i=3\sin\omega t+4\cos\omega t$, (c) $i=3\sin\omega t+4\sin2\omega t$ (in A).

> [!TIP]
> 🧭 **Think first.** Same phase, $90°$, different frequency.

**Step 1.** (a) peak $7$. (b) peak $5$. (c) mean of the product is $0$: $\sqrt{\frac92+\frac{16}2}$.

**✅ Answer.** $4.9$ A; $3.5$ A; $3.5$ A

> [!WARNING]
> **Trap.** One rule for all.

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
