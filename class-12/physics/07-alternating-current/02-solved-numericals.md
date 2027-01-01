# Alternating Current — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $V$, $I$ without index: rms values. $V_0$, $I_0$: peak. $v$, $i$: at a moment. $\varphi$: angle by which the voltage is ahead of the current. $\omega=2\pi f$. Coils, capacitors and transformers are ideal unless something else is given.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Mains · [B2](#b2) Read the formula · [B3](#b3) Bulb · [B4](#b4) Coil on AC · [B5](#b5) Capacitor on AC · [B6](#b6) Double frequency · [B7](#b7) Series circuit · [B8](#b8) Its power · [B9](#b9) Resonance · [B10](#b10) At resonance · [B11](#b11) Turns · [B12](#b12) Bell transformer · [B13](#b13) LC circuit · [B14](#b14) Mean value · [B15](#b15) DC and AC

**🟡 Medium** — [M1](#m1) Two tests · [M2](#m2) R and C · [M3](#m3) Three voltmeters · [M4](#m4) Lamp with a choke · [M5](#m5) Off and at resonance · [M6](#m6) Narrow band · [M7](#m7) Why high voltage? · [M8](#m8) Real transformer · [M9](#m9) AC on top of DC · [M10](#m10) How long? · [M11](#m11) Wattless · [M12](#m12) Twice the same current · [M13](#m13) Other shapes · [M14](#m14) Swinging charge · [M15](#m15) R and L in parallel

**🔴 Advanced** — [A1](#a1) Three branches · [A2](#a2) Two mixed branches · [A3](#a3) Help for a motor · [A4](#a4) AC and DC on a coil · [A5](#a5) Black box · [A6](#a6) Added capacitor · [A7](#a7) At resonance · [A8](#a8) Two capacitors · [A9](#a9) Largest capacitor voltage · [A10](#a10) Dying swing · [A11](#a11) Loudspeaker · [A12](#a12) Edges of the band · [A13](#a13) Turned by 45 degrees · [A14](#a14) Coil with resistance · [A15](#a15) Sum of sines

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Mains

![B1 Mains](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

The mains have $220$ V, $50$ Hz. Find the peak voltage and the period.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- "mains $220$ V" → rms

**2. Which idea, and why?** Peak is $\sqrt2$ times as large.

📖 **Not clear yet? Read:** [Lesson 1: 220 volts are not the top](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $220\sqrt2$; $\dfrac1{50}$ s.

**✅ Answer.** $311$ V; $20$ ms

**🔍 Does it make sense?** $311\cdot0.707=220$. ✓

</details>

---

<a id="b2"></a>
### B2 · Read the formula

![B2 Read the formula](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

$i=10\sin(314t)$ (SI units). Find rms current and frequency.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- formula of a sine → peak in front, $\omega$ inside

**2. Which idea, and why?** Compare with $I_0\sin\omega t$.

📖 **Not clear yet? Read:** [Lesson 1: 220 volts are not the top](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $\dfrac{10}{\sqrt2}$; $f=\dfrac{314}{2\pi}$.

**✅ Answer.** $7.1$ A; $50$ Hz

**🔍 Does it make sense?** $314\approx100\pi$. ✓

**🩺 Where students slip.** $f=314$ Hz.

</details>

---

<a id="b3"></a>
### B3 · Bulb

![B3 Bulb](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

A bulb is marked $100$ W, $220$ V. Find its resistance, the rms current and the peak voltage.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- "$100$ W, $220$ V" → both are rms values

**2. Which idea, and why?** Then the DC formulas hold.

📖 **Not clear yet? Read:** [Lesson 1: 220 volts are not the top](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $R=\dfrac{V^2}P$, $I=\dfrac PV$.

**✅ Answer.** $484\ \Omega$; $0.45$ A; $311$ V

**🔍 Does it make sense?** $220\cdot0.4545=100$. ✓

</details>

---

<a id="b4"></a>
### B4 · Coil on AC

![B4 Coil on AC](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

A pure coil of $25$ mH is joined to $220$ V, $50$ Hz. Find $X_L$ and the current.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "pure coil" → $X_L=\omega L$

**2. Which idea, and why?** Only the induced voltage limits the current.

📖 **Not clear yet? Read:** [Lesson 2: The coil: always late](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $2\pi\cdot50\cdot0.025$; $\dfrac{220}{7.85}$.

**✅ Answer.** $7.85\ \Omega$; $28$ A

**🔍 Does it make sense?** $7.85\cdot28=220$. ✓

**🩺 Where students slip.** mH not changed.

</details>

---

<a id="b5"></a>
### B5 · Capacitor on AC

![B5 Capacitor on AC](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

A capacitor of $15\ \mathrm{\mu F}$ is joined to $220$ V, $50$ Hz. Find $X_C$ and the current (rms and peak).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- capacitor on AC → $X_C=\dfrac1{\omega C}$

**2. Which idea, and why?** Then Ohm with $X_C$.

📖 **Not clear yet? Read:** [Lesson 3: The capacitor: always early](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $\dfrac1{2\pi\cdot50\cdot15\times10^{-6}}$; $\dfrac{220}{212}$.

**✅ Answer.** $212\ \Omega$; $1.04$ A; $1.47$ A

**🔍 Does it make sense?** $1.04\cdot1.41=1.47$. ✓

</details>

---

<a id="b6"></a>
### B6 · Double frequency

![B6 Double frequency](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

The frequency is doubled at the same voltage. What happens to the current in a pure coil, a pure capacitor, a resistor?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- "frequency is doubled" → $X_L\propto f$, $X_C\propto\dfrac1f$

**2. Which idea, and why?** The current is $\dfrac VX$.

📖 **Not clear yet? Read:** [Lesson 3: The capacitor: always early](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $X_L$ doubles, $X_C$ halves.

**✅ Answer.** half; double; the same

**🔍 Does it make sense?** $I_C=V\omega C$: double. ✓

</details>

---

<a id="b7"></a>
### B7 · Series circuit

![B7 Series circuit](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

$R=30\ \Omega$, $X_L=80\ \Omega$, $X_C=40\ \Omega$ in series on $200$ V. Find $Z$ and $I$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- three in series → $Z$ with the difference

**2. Which idea, and why?** $X_L$ and $X_C$ work against each other.

📖 **Not clear yet? Read:** [Lesson 4: All three in a row](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $\sqrt{30^2+40^2}$.

**✅ Answer.** $50\ \Omega$; $4.0$ A

**🔍 Does it make sense?** $30,40,50$. ✓

</details>

---

<a id="b8"></a>
### B8 · Its power

![B8 Its power](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Find phase angle, power factor and power of this circuit.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "power factor" → $\dfrac RZ$

**2. Which idea, and why?** $X_L\gt X_C$: current behind.

📖 **Not clear yet? Read:** [Lesson 7: Who pays? Power](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $\tan\varphi=\dfrac43$, $\cos\varphi=\dfrac{30}{50}$, $P=I^2R$.

**✅ Answer.** $53°$ (current behind); $0.60$; $480$ W

**🔍 Does it make sense?** $200\cdot4\cdot0.6=480$. ✓

</details>

---

<a id="b9"></a>
### B9 · Resonance

![B9 Resonance](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

$L=2.0$ H, $C=32\ \mathrm{\mu F}$, $R=10\ \Omega$ in series. Find $\omega_0$ and $Q$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- "$\omega_0$", "$Q$" → $\dfrac1{\sqrt{LC}}$, $\dfrac{\omega_0L}R$

**2. Which idea, and why?** $R$ does not change $\omega_0$.

📖 **Not clear yet? Read:** [Lesson 5: Resonance: the right rhythm](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $\dfrac1{\sqrt{64\times10^{-6}}}$; $\dfrac{\omega_0L}R$.

**✅ Answer.** $125$ rad/s; $25$

**🔍 Does it make sense?** $8\times10^{-3}\cdot125=1$; $\dfrac{250}{10}=25$. ✓

</details>

---

<a id="b10"></a>
### B10 · At resonance

![B10 At resonance](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

$L=5.0$ H, $C=80\ \mathrm{\mu F}$, $R=40\ \Omega$ on $230$ V at resonance. Find the current and the voltage at the coil.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "at resonance" → $Z=R$

**2. Which idea, and why?** $V_L$ and $V_C$ cancel.

📖 **Not clear yet? Read:** [Lesson 5: Resonance: the right rhythm](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $\omega_0=50$ rad/s, $I=\dfrac{230}{40}$.

**Step 2.** $V_L=I\omega_0L=5.75\cdot250$.

**✅ Answer.** $5.75$ A; $1.44$ kV

**🔍 Does it make sense?** $5.75\cdot250=1437$; $Q=6.25$: $6.25\cdot230=1437$. ✓

</details>

---

<a id="b11"></a>
### B11 · Turns

![B11 Turns](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

A transformer makes $230$ V from $2300$ V. Its primary has $4000$ turns. How many has the secondary?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- turns and voltages → same ratio

**2. Which idea, and why?** Same flux in every turn.

📖 **Not clear yet? Read:** [Lesson 8: The transformer](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $4000\cdot\dfrac{230}{2300}$.

**✅ Answer.** $400$

**🔍 Does it make sense?** $\dfrac{4000}{400}=10$. ✓

</details>

---

<a id="b12"></a>
### B12 · Bell transformer

![B12 Bell transformer](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

An ideal transformer makes $11$ V from $220$ V. The secondary gives $2.0$ A. Find the primary current.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "ideal" → power in = power out

**2. Which idea, and why?** No losses.

📖 **Not clear yet? Read:** [Lesson 8: The transformer](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $220I_p=11\cdot2$.

**✅ Answer.** $0.10$ A

**🔍 Does it make sense?** $22=22$ W. ✓

</details>

---

<a id="b13"></a>
### B13 · LC circuit

![B13 LC circuit](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

A charged capacitor of $30\ \mathrm{\mu F}$ is joined to a coil of $27$ mH. Find $\omega_0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- capacitor + coil, no source → $\dfrac1{\sqrt{LC}}$

**2. Which idea, and why?** Energy swings between them.

📖 **Not clear yet? Read:** [Lesson 9: A swing made of electricity](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $\dfrac1{\sqrt{27\times10^{-3}\cdot30\times10^{-6}}}$.

**✅ Answer.** $1.1\times10^3$ rad/s

**🔍 Does it make sense?** $\sqrt{8.1\times10^{-7}}=9\times10^{-4}$; $\dfrac1{9\times10^{-4}}=1111$. ✓

</details>

---

<a id="b14"></a>
### B14 · Mean value

![B14 Mean value](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

A sine current has the peak $5.0$ A. Find its mean over half a cycle and over a full cycle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- "mean over half a cycle" → $\dfrac2\pi I_0$

**2. Which idea, and why?** Over a full cycle plus and minus cancel.

📖 **Not clear yet? Read:** [Lesson 1: 220 volts are not the top](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $\dfrac2\pi\cdot5$.

**✅ Answer.** $3.2$ A; $0$

**🔍 Does it make sense?** $0.637\cdot5=3.2$. ✓

**🩺 Where students slip.** Mixing mean and rms.

</details>

---

<a id="b15"></a>
### B15 · DC and AC

![B15 DC and AC](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

A lamp is joined in series with (a) a capacitor, (b) a coil. Compare its light on DC and on AC of equal voltage.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- DC against AC → frequency $0$

**2. Which idea, and why?** $X_C$ endless, $X_L=0$.

📖 **Not clear yet? Read:** [Lesson 3: The capacitor: always early](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** Capacitor: gap for DC. Coil: only its wire for DC, $X_L$ for AC.

**✅ Answer.** (a) dark on DC, shines on AC; (b) bright on DC, weaker on AC

**🔍 Does it make sense?** DC cannot cross the gap. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Two tests

![M1 Two tests](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

A coil takes $3.0$ A from $12$ V DC and $2.4$ A from $12$ V, $50$ Hz AC. Find $R$ and $L$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- same coil on DC and AC → $R$ and $Z$

**2. Which idea, and why?** With DC the coil is only its wire.

**3. My strategy.** Two divisions, Pythagoras, $L$.

📖 **Not clear yet? Read:** [Lesson 4: All three in a row](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** DC gives $R$, AC gives $Z$.

**Step 1.** $R=4\ \Omega$, $Z=5\ \Omega$, $X_L=3\ \Omega$.

**Step 2.** $L=\dfrac3{314}$.

**✅ Answer.** $4.0\ \Omega$; $9.5$ mH

**🔍 Does it make sense?** $3,4,5$; $314\cdot0.0095=3$. ✓

**🩺 Where students slip.** $X_L=Z-R=1\ \Omega$.

</details>

---

<a id="m2"></a>
### M2 · R and C

![M2 R and C](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

$200\ \Omega$ and $15\ \mathrm{\mu F}$ in series on $220$ V, $50$ Hz. Find the current and both voltages. Is their sum larger than $220$ V?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- $R$ and $C$ in series → $Z$ with Pythagoras

**2. Which idea, and why?** Their voltages are $90°$ apart.

**3. My strategy.** $X_C$, $Z$, $I$, two voltages, check.

📖 **Not clear yet? Read:** [Lesson 4: All three in a row](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** $X_C=212\ \Omega$.

**Step 1.** $Z=\sqrt{200^2+212^2}=292\ \Omega$.

**Step 2.** $V_R=151$ V, $V_C=160$ V, $\sqrt{151^2+160^2}=220$.

**✅ Answer.** $0.75$ A; $151$ V; $160$ V; yes, but they are $90°$ apart

**🔍 Does it make sense?** $151^2+160^2=48401=220^2$. ✓

**🩺 Where students slip.** Suspecting a mistake because $151+160\gt220$.

</details>

---

<a id="m3"></a>
### M3 · Three voltmeters

![M3 Three voltmeters](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

In a series LCR circuit the meters show $V_R=80$ V, $V_L=100$ V, $V_C=40$ V. Find the source voltage and the power factor.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- three meter values → arrows

**2. Which idea, and why?** $V_L$ and $V_C$ are opposite.

**3. My strategy.** Difference, Pythagoras, $\dfrac{V_R}V$.

📖 **Not clear yet? Read:** [Lesson 4: All three in a row](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** $V_L-V_C$ first.

**Step 1.** $V_L$ and $V_C$ are opposite: $100-40=60$ V.

**Step 2.** At right angles to $V_R$: $V=\sqrt{80^2+60^2}=100$ V.

**Step 3.** $\cos\varphi=\dfrac{V_R}V=0.80$.

**✅ Answer.** $100$ V; $0.80$

**🔍 Does it make sense?** $60,80,100$. ✓

**🩺 Where students slip.** $220$ V.

</details>

---

<a id="m4"></a>
### M4 · Lamp with a choke

![M4 Lamp with a choke](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

A lamp needs $80$ V and $10$ A. It shall run on $220$ V, $50$ Hz with a pure coil in series. Find $L$. What would a resistor instead waste?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- lamp + pure coil → voltages at right angles

**2. Which idea, and why?** The coil takes voltage without heat.

**3. My strategy.** $V_L$ by Pythagoras, $X_L$, $L$.

📖 **Not clear yet? Read:** [Lesson 7: Who pays? Power](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** $V_L=\sqrt{220^2-80^2}$.

**Step 1.** $V_L=205$ V, $X_L=20.5\ \Omega$, $L=\dfrac{20.5}{314}$.

**Step 2.** Resistor: $140\cdot10$.

**✅ Answer.** $65$ mH; $1.4$ kW

**🔍 Does it make sense?** $80^2+205^2=48425\approx220^2$. ✓

**🩺 Where students slip.** $V_L=140$ V.

</details>

---

<a id="m5"></a>
### M5 · Off and at resonance

![M5 Off and at resonance](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

$R=3.0\ \Omega$, $L=25.5$ mH, $C=796\ \mathrm{\mu F}$ on $200$ V, $50$ Hz. Find $Z$ and $P$. Then the source is tuned to resonance: $f_0$ and $P$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- "then tuned to resonance" → new frequency, new reactances

**2. Which idea, and why?** At resonance only $R$ is left.

**3. My strategy.** First $50$ Hz completely, then $f_0$ and $\dfrac{V^2}R$.

📖 **Not clear yet? Read:** [Lesson 7: Who pays? Power](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $X_L=8\ \Omega$, $X_C=4\ \Omega$.

**Step 1.** $Z=5\ \Omega$, $I=40$ A, $P=I^2\cdot3$.

**Step 2.** $f_0=\dfrac1{2\pi\sqrt{LC}}$, $P=\dfrac{200^2}3$.

**✅ Answer.** $5.0\ \Omega$; $4.8$ kW; $35$ Hz; $13$ kW

**🔍 Does it make sense?** $40^2\cdot3=4800$; $\dfrac{40000}3=13333$. ✓

**🩺 Where students slip.** Keeping the old $X_L$ at the new frequency.

</details>

---

<a id="m6"></a>
### M6 · Narrow band

![M6 Narrow band](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

A series circuit has $L=0.10$ H, $R=10\ \Omega$, $\omega_0=1000$ rad/s. Find $C$, $Q$ and the bandwidth $\Delta\omega$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "bandwidth" → $\dfrac RL$

**2. Which idea, and why?** It does not contain $C$.

**3. My strategy.** $C$ from $\omega_0$, $Q$, $\Delta\omega$.

📖 **Not clear yet? Read:** [Lesson 6: Sharp or broad](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** $\Delta\omega=\frac RL$.

**Step 1.** $C=\dfrac1{\omega_0^2L}=\dfrac1{10^6\cdot0.10}=10\ \mu\mathrm F$.

**Step 2.** $Q=\dfrac{\omega_0L}R=\dfrac{100}{10}=10$.

**Step 3.** $\Delta\omega=\dfrac RL=\dfrac{10}{0.10}=100$ rad/s.

**✅ Answer.** $10\ \mathrm{\mu F}$; $10$; $100$ rad/s

**🔍 Does it make sense?** $\dfrac{1000}{10}=100$. ✓

**🩺 Where students slip.** $\Delta\omega$ as the distance to **one** side.

</details>

---

<a id="m7"></a>
### M7 · Why high voltage?

![M7 Why high voltage?](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

A plant sends $800$ kW through a line of $15\ \Omega$. Find the loss at $4000$ V and at $40{,}000$ V.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- same power, two voltages → two currents

**2. Which idea, and why?** The loss needs the **line** current.

**3. My strategy.** $I=\dfrac PV$, then $I^2R$.

📖 **Not clear yet? Read:** [Lesson 8: The transformer](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** $I=\frac PV$, loss $I^2R$.

**Step 1.** $200$ A: $200^2\cdot15$.

**Step 2.** $20$ A: $400\cdot15$.

**✅ Answer.** $600$ kW; $6.0$ kW

**🔍 Does it make sense?** Ten times the voltage: $\dfrac{600}{100}=6$. ✓

**🩺 Where students slip.** Loss $=\frac{V^2}R$ with the voltage of the plant.

</details>

---

<a id="m8"></a>
### M8 · Real transformer

![M8 Real transformer](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

A transformer with $80\%$ efficiency takes $5.0$ kW at $200$ V. Its secondary gives $250$ V. Find both currents.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- "$80\%$" → power out is smaller

**2. Which idea, and why?** The ratio of currents holds only without losses.

**3. My strategy.** $P_{in}$ → $I_p$; $0.8P_{in}$ → $I_s$.

📖 **Not clear yet? Read:** [Lesson 8: The transformer](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** $P_{out}=0.8P_{in}$.

**Step 1.** Primary: $I_p=\dfrac{5000}{200}=25$ A.

**Step 2.** Out: $0.80\cdot5000=4000$ W.

**Step 3.** Secondary: $I_s=\dfrac{4000}{250}=16$ A.

**✅ Answer.** $25$ A; $16$ A

**🔍 Does it make sense?** $250\cdot16=4000$. ✓

**🩺 Where students slip.** $I_s=\frac{200}{250}\cdot25=20$ A: that is for an ideal one.

</details>

---

<a id="m9"></a>
### M9 · AC on top of DC

![M9 AC on top of DC](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

$i=3+4\sqrt2\sin\omega t$ (in A). Find the rms value and the heat in $2.0\ \Omega$ in $10$ s.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- constant part + sine → squares add

**2. Which idea, and why?** The mixed term has the mean zero.

**3. My strategy.** Rms of each, Pythagoras, $I^2Rt$.

📖 **Not clear yet? Read:** [Lesson 10: Other shapes, and AC on DC](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Squares add.

**Step 1.** Direct part $3$ A; the sine has the rms value $\dfrac{4\sqrt2}{\sqrt2}=4$ A.

**Step 2.** Squares add: $\sqrt{3^2+4^2}=5.0$ A.

**Step 3.** Heat: $I^2Rt=25\cdot2.0\cdot10=500$ J.

**✅ Answer.** $5.0$ A; $500$ J

**🔍 Does it make sense?** $9+16=25$; $25\cdot20=500$. ✓

**🩺 Where students slip.** $3+4=7$ A.

</details>

---

<a id="m10"></a>
### M10 · How long?

![M10 How long?](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

How long after zero does a $50$ Hz current reach its rms value for the first time? And its peak?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "first time" → solve the sine

**2. Which idea, and why?** The sine rises fast at the start.

**3. My strategy.** Angle → part of a cycle → time.

📖 **Not clear yet? Read:** [Lesson 1: 220 volts are not the top](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $\sin\omega t=\frac1{\sqrt2}$.

**Step 1.** $T=\dfrac1{50}=20$ ms.

**Step 2.** Rms: $\sin\omega t=\dfrac1{\sqrt2}$: $45°$, that is $\dfrac T8=2.5$ ms.

**Step 3.** Peak: $90°$: $\dfrac T4=5.0$ ms.

**✅ Answer.** $2.5$ ms; $5.0$ ms

**🔍 Does it make sense?** $\dfrac{20}8=2.5$, $\dfrac{20}4=5$. ✓

**🩺 Where students slip.** Half of the time to the peak because it is half of the height: it is not half of the height.

</details>

---

<a id="m11"></a>
### M11 · Wattless

![M11 Wattless](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

A circuit takes $0.50$ A from $100$ V with $\varphi=60°$. Find the power, the working and the wattless part of the current.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- "working" and "wattless" → two parts of the arrow

**2. Which idea, and why?** Only the part along $V$ gives power.

**3. My strategy.** $\cos$ and $\sin$ part, power.

📖 **Not clear yet? Read:** [Lesson 7: Who pays? Power](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** $I\cos\varphi$, $I\sin\varphi$.

**Step 1.** $P=VI\cos\varphi=100\cdot0.5\cdot0.5=25$ W.

**Step 2.** Working part: $I\cos60°=0.25$ A.

**Step 3.** Wattless part: $I\sin60°=0.43$ A.

**✅ Answer.** $25$ W; $0.25$ A; $0.43$ A

**🔍 Does it make sense?** $0.25^2+0.43^2=0.25=0.5^2$. ✓

**🩺 Where students slip.** $0.5=I_w+I_{wl}$ as numbers.

</details>

---

<a id="m12"></a>
### M12 · Twice the same current

![M12 Twice the same current](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

A series LCR circuit has the same current at $400$ Hz and at $900$ Hz. Find $f_0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- same current at two frequencies → same $Z$

**2. Which idea, and why?** Once the coil wins, once the capacitor.

**3. My strategy.** Set the differences opposite, get $LC$.

📖 **Not clear yet? Read:** [Lesson 5: Resonance: the right rhythm](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $X_L-X_C$ has opposite signs.

**Step 1.** $\omega_1L-\dfrac1{\omega_1C}=\dfrac1{\omega_2C}-\omega_2L$: $LC=\dfrac1{\omega_1\omega_2}$.

**✅ Answer.** $600$ Hz

**🔍 Does it make sense?** $400\cdot900=600^2$. ✓

**🩺 Where students slip.** $650$ Hz, the middle.

</details>

---

<a id="m13"></a>
### M13 · Other shapes

![M13 Other shapes](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Find the rms value of (a) a half-wave rectified sine with peak $10$ V, (b) a triangle wave with peak $10$ V.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- unusual shape → definition of rms

**2. Which idea, and why?** $\sqrt2$ is only for the full sine.

**3. My strategy.** Square, mean, root for each shape.

📖 **Not clear yet? Read:** [Lesson 10: Other shapes, and AC on DC](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** Square, mean, root.

**Step 1.** (a) half of $\frac{V_0^2}2$. (b) mean of $x^2$ from $0$ to $1$ is $\frac13$.

**✅ Answer.** (a) $5.0$ V; (b) $5.8$ V

**🔍 Does it make sense?** $\dfrac{100}4=5^2$; $\dfrac{100}3=33.3=5.77^2$. ✓

**🩺 Where students slip.** Dividing by $\sqrt2$ every time.

</details>

---

<a id="m14"></a>
### M14 · Swinging charge

![M14 Swinging charge](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

A capacitor of $30\ \mathrm{\mu F}$ with $6.0$ mC is joined to a coil of $27$ mH. Find the energy, the greatest current, and when it is reached first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- charged capacitor + coil → swinging

**2. Which idea, and why?** The energy stays.

**3. My strategy.** Energy, $I_0=\omega_0q_0$, $\dfrac T4$.

📖 **Not clear yet? Read:** [Lesson 9: A swing made of electricity](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** $\frac{q_0^2}{2C}$, $\omega_0q_0$, $\frac T4$.

**Step 1.** $\dfrac{36\times10^{-6}}{60\times10^{-6}}$.

**Step 2.** $1.11\times10^3\cdot6\times10^{-3}$; $\dfrac{\pi}{2\omega_0}$.

**✅ Answer.** $0.60$ J; $6.7$ A; $1.4$ ms

**🔍 Does it make sense?** $\dfrac12\cdot0.027\cdot6.67^2=0.60$. ✓

**🩺 Where students slip.** $I_0=\frac{q_0}T$.

</details>

---

<a id="m15"></a>
### M15 · R and L in parallel

![M15 R and L in parallel](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

$R=40\ \Omega$ and $X_L=30\ \Omega$ in parallel on $120$ V. Find the current of the source, the impedance and the power factor.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "in parallel" → same voltage

**2. Which idea, and why?** The currents are $90°$ apart.

**3. My strategy.** Branch currents, Pythagoras, $\dfrac{I_R}I$.

📖 **Not clear yet? Read:** [Lesson 11: Side by side](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** Currents as arrows.

**Step 1.** $I_R=3$ A, $I_L=4$ A.

**Step 2.** $Z=\dfrac{120}5$, $\cos\varphi=\dfrac35$.

**✅ Answer.** $5.0$ A; $24\ \Omega$; $0.60$

**🔍 Does it make sense?** $24$ Ω is smaller than both. ✓

**🩺 Where students slip.** $Z=\sqrt{40^2+30^2}$: that is for series.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Three branches

![A1 Three branches](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $R=40\ \Omega$, $X_L=30\ \Omega$, $X_C=60\ \Omega$ in parallel on $120$ V. Find the current of the source.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** Three branches, three currents, different phase.

**2. What do the words tell me?**

- $L$ and $C$ parallel → their currents are opposite

**3. What do I want, and what is my plan?**

- I want: Source current.
- **My strategy:** Each current, difference $I_L-I_C$, Pythagoras.

**4. Which idea, and why?** The **voltage** is the common arrow.

📖 **Not clear yet? Read:** [Lesson 11: Side by side](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $I_L$ and $I_C$ are opposite.

**Step 1.** $I_R=\dfrac{120}{40}=3$ A, $I_L=\dfrac{120}{30}=4$ A, $I_C=\dfrac{120}{60}=2$ A.

**Step 2.** $I_L$ and $I_C$ are opposite: $4-2=2$ A.

**Step 3.** $I=\sqrt{3^2+2^2}=3.6$ A. $I_L$ wins: behind the voltage.

**✅ Answer.** $3.6$ A, behind the voltage

**🔍 Does it make sense?** $3.6^2=12.96\approx13$. ✓

**🩺 Where students slip.** $9$ A.

</details>

---

<a id="a2"></a>
### A2 · Two mixed branches

![A2 Two mixed branches](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* On $100$ V lie in parallel: branch 1 with $R_1=6\ \Omega$ and $X_L=8\ \Omega$, branch 2 with $R_2=8\ \Omega$ and $X_C=6\ \Omega$. Find the current of the source and the power.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** Each branch has its own phase angle.

**2. What do the words tell me?**

- mixed branches → split into working and wattless part

**3. What do I want, and what is my plan?**

- I want: Current and power.
- **My strategy:** Current of each branch, two parts, add part by part.

**4. Which idea, and why?** Arrows are added **by components**.

📖 **Not clear yet? Read:** [Lesson 11: Side by side](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** Working and wattless parts of each branch.

**Step 1.** $I_1=10$ A: $6$ working, $8$ behind. $I_2=10$ A: $8$ working, $6$ ahead.

**Step 2.** $\sqrt{14^2+2^2}$; $P=100\cdot14$.

**✅ Answer.** $14.1$ A; $1.4$ kW

**🔍 Does it make sense?** $I^2R$: $600+800=1400$. ✓

**🩺 Where students slip.** Adding the impedances as resistors.

</details>

---

<a id="a3"></a>
### A3 · Help for a motor

![A3 Help for a motor](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A motor takes $3.0$ kW from $200$ V, $50$ Hz with power factor $0.60$. Which capacitor in parallel makes it $1$? Current in the line before and after?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A motor draws more current than its work needs.

**2. What do the words tell me?**

- "power factor $1$" → remove the wattless part

**3. What do I want, and what is my plan?**

- I want: $C$, two currents.
- **My strategy:** $P\tan\varphi=\omega CV^2$; $I$ before and after.

**4. Which idea, and why?** Capacitor and coil exchange energy **with each other**.

📖 **Not clear yet? Read:** [Lesson 12: Helping a motor](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** The capacitor delivers $P\tan\varphi$.

**Step 1.** $3000\cdot\dfrac43=4000$ (volt-ampere, wattless).

**Step 2.** $C=\dfrac{4000}{314\cdot200^2}$.

**Step 3.** $I=\dfrac{3000}{200\cdot0.6}$, later $\dfrac{3000}{200}$.

**✅ Answer.** $318\ \mathrm{\mu F}$; $25$ A; $15$ A

**🔍 Does it make sense?** $25\cdot0.6=15$. ✓

**🩺 Where students slip.** Putting it in series: the motor would get another voltage.

</details>

---

<a id="a4"></a>
### A4 · AC and DC on a coil

![A4 AC and DC on a coil](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $v=10+20\sqrt2\sin\omega t$ (in V) lies on $R=10\ \Omega$ in series with a coil, $X_L=10\ \Omega$. Find the rms current and the power.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** A battery and an AC source act together.

**2. What do the words tell me?**

- $10+20\sqrt2\sin\omega t$ → two separate problems

**3. What do I want, and what is my plan?**

- I want: Rms current and power.
- **My strategy:** DC with $R$, AC with $Z$, squares add.

**4. Which idea, and why?** For DC the coil is **only a wire**.

📖 **Not clear yet? Read:** [Lesson 10: Other shapes, and AC on DC](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Two problems, one after the other.

**Step 1.** DC: $1$ A. AC: $\dfrac{20}{\sqrt{200}}=\sqrt2$ A.

**Step 2.** $I^2=1+2$.

**✅ Answer.** $1.7$ A; $30$ W

**🔍 Does it make sense?** $\sqrt{200}=14.14$; $3\cdot10=30$. ✓

**🩺 Where students slip.** Using $Z$ for the direct part, too.

</details>

---

<a id="a5"></a>
### A5 · Black box

![A5 Black box](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $v=100\sin(100t)$ V drives $i=100\sin\left(100t+\frac\pi3\right)$ mA. Find the power, and what the box can contain ($R$ and one more, in series).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** From voltage and current one finds the hidden parts.

**2. What do the words tell me?**

- $+\dfrac\pi3$ in the current → current ahead => capacitor

**3. What do I want, and what is my plan?**

- I want: Power, $R$, $C$.
- **My strategy:** $\dfrac12V_0I_0\cos\varphi$; $Z$ split by the angle.

**4. Which idea, and why?** The **phase** tells which element it is.

📖 **Not clear yet? Read:** [Lesson 7: Who pays? Power](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** $\frac12V_0I_0\cos\varphi$; the current is ahead.

**Step 1.** $\frac12\cdot100\cdot0.1\cdot\frac12$.

**Step 2.** $Z=1000\ \Omega$: $R=500\ \Omega$, $X_C=866\ \Omega$, $C=\dfrac1{100\cdot866}$.

**✅ Answer.** $2.5$ W; $500\ \Omega$ with $11.5\ \mathrm{\mu F}$

**🔍 Does it make sense?** $500^2+866^2=10^6$. ✓

**🩺 Where students slip.** $P=V_0I_0\cos\varphi$.

</details>

---

<a id="a6"></a>
### A6 · Added capacitor

![A6 Added capacitor](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A coil with power factor $0.60$ is on a fixed AC voltage. A capacitor in series brings the power factor to $1$. By which factor does the power grow?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** A capacitor cancels the coil. The current grows.

**2. What do the words tell me?**

- "power factor to $1$" → $Z$ becomes $R$

**3. What do I want, and what is my plan?**

- I want: Factor of the power.
- **My strategy:** $P\propto\dfrac1{Z^2}$.

**4. Which idea, and why?** $V$ and $R$ stay the same.

📖 **Not clear yet? Read:** [Lesson 7: Who pays? Power](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** $P=\frac{V^2}{Z^2}R$.

**Step 1.** $P=I^2R=\dfrac{V^2R}{Z^2}$.

**Step 2.** Before: $\dfrac RZ=0.60$, so $Z=\dfrac R{0.6}$. After: $Z=R$.

**Step 3.** Factor: $\left(\dfrac1{0.6}\right)^2=2.8$.

**✅ Answer.** $2.8$

**🔍 Does it make sense?** $0.6^2=0.36$; $\dfrac1{0.36}=2.78$. ✓

**🩺 Where students slip.** $\frac1{0.6}$.

</details>

---

<a id="a7"></a>
### A7 · At resonance

![A7 At resonance](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(More than one correct)* Series LCR at resonance. (A) The current is greatest. (B) $V_C$ can be larger than the source voltage. (C) The energy in coil and capacitor together is constant in time. (D) The bandwidth $\Delta\omega$ depends on $C$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** The source works with the own rhythm of the circuit.

**2. What do the words tell me?**

- "at resonance" → $X_L=X_C$

**3. What do I want, and what is my plan?**

- I want: True statements.
- **My strategy:** Check each one with a formula.

**4. Which idea, and why?** $\Delta\omega$: look for $C$ **after** putting in $Q$ and $\omega_0$.

📖 **Not clear yet? Read:** [Lesson 5: Resonance: the right rhythm](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** (C): write both energies.

**Step 1.** $\frac12LI_0^2\sin^2\omega t+\dfrac{I_0^2}{2\omega_0^2C}\cos^2\omega t=\frac12LI_0^2$, as $\dfrac1{\omega_0^2C}=L$.

**Step 2.** $\Delta\omega=\dfrac RL$.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $\dfrac{\omega_0}Q=\dfrac RL$. ✓

**🩺 Where students slip.** (D), because $Q$ contains $C$.

</details>

---

<a id="a8"></a>
### A8 · Two capacitors

![A8 Two capacitors](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A capacitor of $10\ \mathrm{\mu F}$ with $100$ V is joined through a coil of $20$ mH to an equal empty capacitor. Find the greatest current.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Charge flows through a coil from a full to an empty capacitor.

**2. What do the words tell me?**

- "greatest current" → no voltage at the coil

**3. What do I want, and what is my plan?**

- I want: $I$.
- **My strategy:** Charges at that moment, energy balance.

**4. Which idea, and why?** $\dfrac{dI}{dt}=0$ means **both capacitors equal**.

📖 **Not clear yet? Read:** [Lesson 9: A swing made of electricity](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** At that moment the coil has no voltage: both capacitors have $50$ V.

**Step 1.** Energy: $\frac12CV_0^2-2\cdot\frac12C\dfrac{V_0^2}4=\frac14CV_0^2=\frac12LI^2$.

**Step 2.** $I=V_0\sqrt{\dfrac C{2L}}$.

**✅ Answer.** $1.6$ A

**🔍 Does it make sense?** $\dfrac12\cdot0.02\cdot2.5=0.025$ J $=\dfrac14\cdot10^{-5}\cdot10^4$. ✓

**🩺 Where students slip.** All energy into the coil.

</details>

---

<a id="a9"></a>
### A9 · Largest capacitor voltage

![A9 Largest capacitor voltage](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $L=0.10$ H, $C=10\ \mathrm{\mu F}$, $R=100\ \Omega$ in series. At which $\omega$ is $V_C$ greatest?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** The voltage of the capacitor has its top not where the current has it.

**2. What do the words tell me?**

- "$V_C$ is greatest" → $\omega Z$ smallest

**3. What do I want, and what is my plan?**

- I want: $\omega$.
- **My strategy:** Square, use $\omega^2$ as variable, derivative zero.

**4. Which idea, and why?** $V_C=IX_C$ has an extra $\dfrac1\omega$.

📖 **Not clear yet? Read:** [Lesson 13: The tool for everything](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** $V_C\propto\frac1{\omega Z}$: smallest $\omega^2Z^2$.

**Step 1.** $\omega^2R^2+\left(\omega^2L-\dfrac1C\right)^2$: derivative in $\omega^2$ zero.

**Step 2.** $\omega^2=\omega_0^2-\dfrac{R^2}{2L^2}=10^6-5\times10^5$.

**✅ Answer.** $707$ rad/s

**🔍 Does it make sense?** $707^2=5\times10^5$. ✓

**🩺 Where students slip.** $\omega_0=1000$ rad/s: that is for the current.

</details>

---

<a id="a10"></a>
### A10 · Dying swing

![A10 Dying swing](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* An LC circuit has $L=0.20$ H and a small resistance of $2.0\ \Omega$. After which time is half of the energy gone?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A swing with a little friction loses energy slowly.

**2. What do the words tell me?**

- "half of the energy" → exponential law

**3. What do I want, and what is my plan?**

- I want: Time.
- **My strategy:** Mean loss per second with $U$, then $\ln2$.

**4. Which idea, and why?** With small $R$ coil and capacitor **share the energy equally** on average.

📖 **Not clear yet? Read:** [Lesson 9: A swing made of electricity](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Loss $I^2R$; on average half of the energy is in the coil.

**Step 1.** $\overline{\frac12Li^2}=\dfrac U2$, so $\overline{i^2}=\dfrac UL$.

**Step 2.** $\dfrac{dU}{dt}=-\dfrac RLU$: $t=\dfrac LR\ln2$.

**✅ Answer.** $69$ ms

**🔍 Does it make sense?** $0.1\cdot0.693=0.069$. ✓

**🩺 Where students slip.** $e^{-Rt/2L}$ for the energy: that is for the charge.

</details>

---

<a id="a11"></a>
### A11 · Loudspeaker

![A11 Loudspeaker](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A source of $40$ V with inner resistance $800\ \Omega$ feeds a loudspeaker of $8.0\ \Omega$ through an ideal transformer. Which turns ratio gives the most power, and how much?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

When does a source give the most power? What can the transformer change?

📖 **Not clear yet? Read:** [Lesson 8: The transformer](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** $R\thinspace n^2$ = inner resistance, then the power.

> **Key idea.** The source sees $R\left(\frac{N_p}{N_s}\right)^2$.

**Step 1.** $800=8\cdot n^2$: $n=10$.

**Step 2.** $P=\dfrac{V^2}{4\cdot800}$.

**✅ Answer.** $10:1$; $0.50$ W

**🔍 Does it make sense?** $I=\dfrac{40}{1600}=0.025$ A: $0.025^2\cdot800=0.5$. ✓

**🩺 Where students slip.** $n=100$.

</details>

---

<a id="a12"></a>
### A12 · Edges of the band

![A12 Edges of the band](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $L=0.50$ H, $C=20\ \mathrm{\mu F}$, $R=50\ \Omega$. Find the two $\omega$ with half of the greatest power.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

How large must $Z$ be for half of the power?

📖 **Not clear yet? Read:** [Lesson 13: The tool for everything](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** $X_L-X_C=\pm R$: two quadratic equations.

> **Key idea.** $\omega L-\frac1{\omega C}=\pm R$.

**Step 1.** $\omega=\sqrt{\omega_0^2+\left(\dfrac R{2L}\right)^2}\pm\dfrac R{2L}$, $\omega_0^2=10^5$.

**Step 2.** $320.2\pm50$.

**✅ Answer.** $270$ and $370$ rad/s

**🔍 Does it make sense?** $\omega_1\omega_2=270\cdot370\approx10^5=\omega_0^2$. ✓

**🩺 Where students slip.** $\omega_0\pm50$ is only a good estimate.

</details>

---

<a id="a13"></a>
### A13 · Turned by 45 degrees

![A13 Turned by 45 degrees](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $R=1.0\ \mathrm{k\Omega}$ and $C=0.10\ \mathrm{\mu F}$ in series. At which frequency is the voltage at $R$ $45°$ ahead of the source? Which part of the source voltage is it then?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Draw the arrows of $R$ and $C$. When is the angle $45°$?

📖 **Not clear yet? Read:** [Lesson 4: All three in a row](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** $X_C=R$, then $f$ and $\dfrac RZ$.

> **Key idea.** $X_C=R$.

**Step 1.** $\omega=\dfrac1{RC}=10^4$ rad/s.

**Step 2.** $V_R=\dfrac V{\sqrt2}$.

**✅ Answer.** $1.6$ kHz; $71\%$

**🔍 Does it make sense?** $\dfrac{10^4}{6.28}=1592$. ✓

**🩺 Where students slip.** $50\%$.

</details>

---

<a id="a14"></a>
### A14 · Coil with resistance

![A14 Coil with resistance](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $R=7.0\ \Omega$ and a real coil in series on $100$ V. Measured: $35$ V at $R$, $75$ V at the coil. Find resistance and reactance of the coil.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

The coil voltage is an arrow with two parts. Which two lengths do you know?

📖 **Not clear yet? Read:** [Lesson 4: All three in a row](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Two equations, subtract, then divide by $I$.

> **Key idea.** Two Pythagoras equations.

**Step 1.** $I=5$ A. $V_r^2+V_x^2=75^2$, $(35+V_r)^2+V_x^2=100^2$.

**Step 2.** Difference: $70V_r=10000-5625-1225$: $V_r=45$ V, $V_x=60$ V.

**✅ Answer.** $9.0\ \Omega$; $12\ \Omega$

**🔍 Does it make sense?** $45^2+60^2=75^2$; $80^2+60^2=100^2$. ✓

**🩺 Where students slip.** Taking the coil as pure: $35^2+75^2\ne100^2$.

</details>

---

<a id="a15"></a>
### A15 · Sum of sines

![A15 Sum of sines](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the rms value of (a) $i=3\sin\omega t+4\sin\omega t$, (b) $i=3\sin\omega t+4\cos\omega t$, (c) $i=3\sin\omega t+4\sin2\omega t$ (in A).

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Can you write the two sines as one? For which cases?

📖 **Not clear yet? Read:** [Lesson 10: Other shapes, and AC on DC](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Same frequency: arrows first. Different: squares add.

> **Key idea.** Same phase, $90°$, different frequency.

**Step 1.** (a) peak $7$. (b) peak $5$. (c) mean of the product is $0$: $\sqrt{\frac92+\frac{16}2}$.

**✅ Answer.** $4.9$ A; $3.5$ A; $3.5$ A

**🔍 Does it make sense?** $\dfrac7{\sqrt2}=4.95$; $\dfrac5{\sqrt2}=3.54$. ✓

**🩺 Where students slip.** One rule for all.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
