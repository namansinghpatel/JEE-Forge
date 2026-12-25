# Alternating Current — Learn It Step by Step

> **Start here if the chapter is new for you.** Why 220 volts are really 311, why a coil makes the current late, and how a radio finds its station.
> You need only: sine and cosine, the coil and the capacitor ($V=L\frac{dI}{dt}$, $Q=CV$), and Pythagoras.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [220 volts are not the top](#l1) 🎬
2. [The coil: always late](#l2) 🎬
3. [The capacitor: always early](#l3)
4. [All three in a row](#l4) 🎬
5. [Resonance: the right rhythm](#l5) 🎬
6. [Sharp or broad](#l6)
7. [Who pays? Power](#l7)
8. [The transformer](#l8) 🎬
9. [A swing made of electricity](#l9) 🎬
10. [Other shapes, and AC on DC](#l10)
11. [Side by side](#l11)
12. [Helping a motor](#l12) 🎬
13. [The tool for everything](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. 220 volts are not the top

![1. 220 volts are not the top](./assets/learn/l1.webp)

🎬 **Moving picture.** Squaring turns the lower half up. The mean of the squares is half of the peak square.

![Moving picture: square](./assets/anim/square.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The voltage of the socket goes up and down $50$ times per second. Its mean is zero! And still the heater gets hot. How strong is it "really"?


**🤔 Think**

1. $v=V_0\sin\omega t$. $\omega=2\pi f$, $T=\frac1f$.
2. Heat goes with $v^2$. That is never negative.
3. Mean of $\sin^2$: it swings evenly between $0$ and $1$: $\frac12$.
4. So the heat is that of a steady voltage $V$ with $V^2=\frac{V_0^2}2$: $V=\frac{V_0}{\sqrt2}$: **rms** (root of the mean of the square).
5. Numbers without a word are rms. $220$ V: the top is $311$ V.
6. Mean over a **half** cycle: $\frac2\pi V_0=0.64V_0$ (for charge, not for heat).

**⭐ Result**

$$\boxed{V_{rms}=\frac{V_0}{\sqrt2}\qquad I_{rms}=\frac{I_0}{\sqrt2}}$$

**🔍 Test it**

Heater: $\frac{V_0^2}{2R}$ is half of the top power. The power really swings between $0$ and the top. Correct.

**⚠️ A common wrong idea**

"A capacitor marked $250$ V is safe on $220$ V." The peak is $311$ V: it can break.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is a mean over the full cycle no good for a heater?

*Answer:* It is zero, but current in both directions heats.

**Step 1 (easy).** $V_0=170$ V. rms?

*Answer:* $\mathbf{120}$ V.

**Step 2 (medium).** $i=8\sin(628t)$ A in $5\ \Omega$. Frequency and average power?

*Answer:* $\mathbf{100}$ Hz; $\frac12\cdot64\cdot5=\mathbf{160}$ W.

**Step 3 (hard).** How long in each half cycle ($50$ Hz) is the voltage above its rms value?

*Answer:* From $45°$ to $135°$: $\frac T4=\mathbf{5}$ **ms**.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--mains) · [B2](./02-solved-numericals.md#b2--read-the-formula) · [B3](./02-solved-numericals.md#b3--bulb) · [B14](./02-solved-numericals.md#b14--mean-value) · [M10](./02-solved-numericals.md#m10--how-long) · [P1](./03-practice.md#p1--peak-to-rms) · [P2](./03-practice.md#p2--omega) · [P13](./03-practice.md#p13--changes-of-direction) · [P14](./03-practice.md#p14--meter) · [P16](./03-practice.md#p16--at-a-moment) · [P17](./03-practice.md#p17--lamp)

---

<a id="l2"></a>
## 2. The coil: always late

![2. The coil: always late](./assets/learn/l2.webp)

🎬 **Moving picture.** Same voltage three times. Look at the blue dot in the middle picture: it comes later.

![Moving picture: phase](./assets/anim/phase.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Push a heavy wagon to and fro. When you push hardest, it does not yet go fastest. Its speed is behind your push. The coil is such a wagon.


**🤔 Think**

1. Coil: $v=L\frac{di}{dt}$. The voltage tells how fast the current **changes**.
2. $i=I_0\sin\omega t$: then $\frac{di}{dt}=\omega I_0\cos\omega t$: $v=\omega LI_0\cos\omega t$.
3. Cosine is a quarter period **before** sine: voltage first, current $90°$ later.
4. Peaks: $V_0=\omega L\cdot I_0$: like Ohm's law with $X_L=\omega L$.
5. Fast changes: the coil resists more. Steady current: not at all.

**⭐ Result**

$$\boxed{X_L=\omega L\qquad I=\frac V{X_L}\qquad\text{current }90°\text{ behind}}$$

**🔍 Test it**

$f=0$: $X_L=0$: a wire. Correct.

**⚠️ A common wrong idea**

"$v=iX_L$ at every moment." Only for the peaks or the rms values. When $i$ is greatest, $v$ is zero.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** At the moment the current in a coil is greatest: how large is the voltage at the coil?

*Answer:* Zero: the current does not change just then.

**Step 1 (easy).** $L=0.5$ H, $\omega=200$ rad/s, $V=50$ V. Current?

*Answer:* $\mathbf{0.5}$ A.

**Step 2 (medium).** A coil takes $2$ A at $50$ Hz. At $200$ Hz, same voltage?

*Answer:* $\mathbf{0.5}$ A.

**Step 3 (hard).** $v=100\cos(500t)$ V on $L=0.4$ H. Write $i(t)$.

*Answer:* $X_L=200$: $\mathbf{i=0.5\sin(500t)}$ **A**.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--coil-on-ac) · [P3](./03-practice.md#p3--reactance-of-a-coil) · [P6](./03-practice.md#p6--who-is-first) · [P25](./03-practice.md#p25--60-hz)

---

<a id="l3"></a>
## 3. The capacitor: always early

![3. The capacitor: always early](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A bucket under a tap: the water flows in **first**, then the level rises. In a capacitor the current comes first, then the voltage.


**🤔 Think**

1. $q=Cv$, so $i=C\frac{dv}{dt}$: current is large when the voltage **changes** fast.
2. $v=V_0\sin\omega t$: $i=\omega CV_0\cos\omega t$: a quarter period **before** the voltage.
3. $I_0=\omega CV_0$: $X_C=\frac1{\omega C}$.
4. Fast changes: much charge to and fro, large current: small $X_C$. Steady: no current: a gap.
5. Charge never crosses the gap. It only runs to the plates and back.

**⭐ Result**

$$\boxed{X_C=\frac1{\omega C}\qquad I=\frac V{X_C}\qquad\text{current }90°\text{ ahead}}$$

**🔍 Test it**

$\frac1{\mathrm{s^{-1}F}}=\mathrm{\frac sF=\frac{s\thinspace V}{C}=\frac VA=\Omega}$. Correct.

**⚠️ A common wrong idea**

"Current ahead of the voltage" means that it knows the future. No: both have been swinging for long, the current just has its peak earlier.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A lamp in series with a capacitor on AC. A second equal capacitor is put parallel to the first. Brighter or darker?

*Answer:* Brighter: $C$ larger, $X_C$ smaller.

**Step 1 (easy).** $C=10\ \mathrm{\mu F}$, $\omega=1000$ rad/s. $X_C$?

*Answer:* $\mathbf{100\ \Omega}$.

**Step 2 (medium).** At which frequency has this capacitor $1\ \mathrm{k\Omega}$?

*Answer:* $\omega=100$: $\mathbf{16}$ Hz.

**Step 3 (hard).** $v=50\sin(1000t)$ V on $4\ \mathrm{\mu F}$. $i(t)$?

*Answer:* $\mathbf{i=0.2\cos(1000t)}$ **A**.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--capacitor-on-ac) · [B6](./02-solved-numericals.md#b6--double-frequency) · [B15](./02-solved-numericals.md#b15--dc-and-ac) · [P4](./03-practice.md#p4--reactance-of-a-capacitor) · [P5](./03-practice.md#p5--on-dc)

---

<a id="l4"></a>
## 4. All three in a row

![4. All three in a row](./assets/learn/l4.webp)

🎬 **Moving picture.** Coil up, capacitor down, resistor to the right. The red arrow is what the source feels.

![Moving picture: lcr](./assets/anim/lcr.svg)

🎬 A turning arrow draws a sine curve.

![Moving picture: phasor](./assets/anim/phasor.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Three voltmeters show $80$, $100$ and $40$ volts. The source has only... $100$! Is $80+100+40=100$? With arrows: yes.


**🤔 Think**

1. In a row the **current** is the same everywhere. Draw it to the right.
2. $V_R$ along it. $V_L$ is ahead: up. $V_C$ is behind: down.
3. Up and down fight: $V_L-V_C$ is left.
4. Pythagoras: $V=\sqrt{V_R^2+(V_L-V_C)^2}$.
5. Divide by $I$: $Z=\sqrt{R^2+(X_L-X_C)^2}$. The angle: $\tan\varphi=\frac{X_L-X_C}R$.
6. Coil wins: current behind. Capacitor wins: current ahead.

**⭐ Result**

$$\boxed{Z=\sqrt{R^2+(X_L-X_C)^2}\qquad\tan\varphi=\frac{X_L-X_C}R}$$

**🔍 Test it**

Without coil and capacitor: $Z=R$, $\varphi=0$. Correct.

**⚠️ A common wrong idea**

$Z=R+X_L+X_C$. That is adding steps to the north and to the east as one length.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can $V_L$ alone be larger than the source voltage?

*Answer:* Yes, when a large part is cancelled by $V_C$.

**Step 1 (easy).** $R=12\ \Omega$, $X_L=5\ \Omega$. $Z$?

*Answer:* $\mathbf{13\ \Omega}$.

**Step 2 (medium).** $V=130$ V on this circuit. $V_R$ and $V_L$?

*Answer:* $I=10$ A: $\mathbf{120}$ V, $\mathbf{50}$ V.

**Step 3 (hard).** $V_R=60$ V, $V_C=30$ V, source $100$ V. $V_L$?

*Answer:* $V_L-V_C=\pm80$: $\mathbf{110}$ **V** ($-50$ is impossible).

</details>

🎯 **More of this kind:** [A13](./02-solved-numericals.md#a13--turned-by-45-degrees) · [A14](./02-solved-numericals.md#a14--coil-with-resistance) · [B7](./02-solved-numericals.md#b7--series-circuit) · [M1](./02-solved-numericals.md#m1--two-tests) · [M2](./02-solved-numericals.md#m2--r-and-c) · [M3](./02-solved-numericals.md#m3--three-voltmeters) · [P8](./03-practice.md#p8--impedance) · [P18](./03-practice.md#p18--lcr) · [P19](./03-practice.md#p19--two-voltages) · [P32](./03-practice.md#p32--against-each-other)

---

<a id="l5"></a>
## 5. Resonance: the right rhythm

![5. Resonance: the right rhythm](./assets/learn/l5.webp)

🎬 **Moving picture.** The frequency goes slowly up and down. The lamp shines only near one value.

![Moving picture: reso](./assets/anim/reso.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Push a swing at its own rhythm: a child can move an adult. Any other rhythm: nearly nothing happens. That is how a radio finds one station among hundreds.


**🤔 Think**

1. $X_L$ grows with $f$, $X_C$ falls. Somewhere they are equal.
2. There $\omega L=\frac1{\omega C}$: $\omega_0=\frac1{\sqrt{LC}}$.
3. They cancel: $Z=R$, the smallest possible. Current greatest: $\frac VR$. $\varphi=0$.
4. Coil and capacitor still have large voltages, but opposite ones.
5. Below $f_0$ the capacitor wins, above it the coil.
6. Equal currents at $\omega_1$ and $\omega_2$: $\omega_1\omega_2=\omega_0^2$.

**⭐ Result**

$$\boxed{\omega_0=\frac1{\sqrt{LC}}\qquad Z_{min}=R\qquad I_{max}=\frac VR}$$

**🔍 Test it**

Larger $L$ or $C$: heavier swing, softer spring: slower. Correct.

**⚠️ A common wrong idea**

"At resonance the voltage at the coil is zero." $V_L-V_C$ is zero, not $V_L$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A series circuit is at resonance. $R$ is doubled. What happens to $f_0$ and to the current?

*Answer:* $f_0$ stays, the current halves.

**Step 1 (easy).** $L=0.1$ H, $C=10\ \mathrm{\mu F}$. $\omega_0$?

*Answer:* $\mathbf{1000}$ rad/s.

**Step 2 (medium).** $f_0=1$ MHz with $C=100$ pF. Which $C$ for $2$ MHz?

*Answer:* $\frac14$: $\mathbf{25}$ pF.

**Step 3 (hard).** At $\omega_0$: $X_L=X_C=60\ \Omega$. At $\omega=2\omega_0$ and $R=90\ \Omega$: $Z$?

*Answer:* $120-30=90$: $\mathbf{127\ \Omega}$.

</details>

🎯 **More of this kind:** [A7](./02-solved-numericals.md#a7--at-resonance) · [B9](./02-solved-numericals.md#b9--resonance) · [B10](./02-solved-numericals.md#b10--at-resonance) · [M12](./02-solved-numericals.md#m12--twice-the-same-current) · [P9](./03-practice.md#p9--tuning) · [P10](./03-practice.md#p10--smallest-z) · [P20](./03-practice.md#p20--find-c) · [P21](./03-practice.md#p21--power-at-resonance) · [P29](./03-practice.md#p29--four-times-c) · [P31](./03-practice.md#p31--below-resonance) · [P38](./03-practice.md#p38--same-current-twice) · [P45](./03-practice.md#p45--twice-the-resonance)

---

<a id="l6"></a>
## 6. Sharp or broad

![6. Sharp or broad](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A good bell rings long and with one clear tone. A piece of wood: only "tock". The circuit with little $R$ is the bell.


**🤔 Think**

1. Near $\omega_0$: $Z$ grows as soon as $X_L-X_C$ is not small **against** $R$.
2. Small $R$: this happens at once: narrow, high peak. Large $R$: broad, low.
3. Half power where $\lvert X_L-X_C\rvert=R$. Distance of the two points: $\Delta\omega=\frac RL$.
4. Sharpness: $Q=\frac{\omega_0}{\Delta\omega}=\frac{\omega_0L}R$.
5. Same number: how many times larger $V_L$ is than the source: $V_L=\frac VR\omega_0L=QV$.

**⭐ Result**

$$\boxed{Q=\frac{\omega_0L}R=\frac1R\sqrt{\frac LC}\qquad\Delta\omega=\frac RL}$$

**🔍 Test it**

$R\to0$: $Q\to\infty$, infinitely narrow. Correct.

**⚠️ A common wrong idea**

Using $\Delta f=\frac RL$. That is $\Delta\omega$; $\Delta f=\frac R{2\pi L}$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which circuit is better for a radio: $Q=5$ or $Q=100$?

*Answer:* $100$: it separates stations that lie near each other.

**Step 1 (easy).** $\omega_0=5000$ rad/s, $L=20$ mH, $R=5\ \Omega$. $Q$?

*Answer:* $\mathbf{20}$.

**Step 2 (medium).** Source $2$ V at resonance. Voltage at the capacitor?

*Answer:* $\mathbf{40}$ V.

**Step 3 (hard).** $Q$ shall be doubled with the same $f_0$ and the same $R$. How must $L$ and $C$ change?

*Answer:* $L$ **double**, $C$ **half**.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6--narrow-band) · [P22](./03-practice.md#p22--quality) · [P23](./03-practice.md#p23--large-voltage) · [P43](./03-practice.md#p43--radio)

---

<a id="l7"></a>
## 7. Who pays? Power

![7. Who pays? Power](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Pull a wagon with a rope that is slanted. Only the part of your force along the way works. In AC only the part of the current that goes with the voltage works.


**🤔 Think**

1. $p=vi$ at every moment. For a coil: a quarter period it takes energy, the next quarter it gives it back. Mean $0$. The capacitor, too.
2. Only $R$ keeps energy: $P=I^2R$.
3. From the triangle: $R=Z\cos\varphi$, so $P=I\cdot IZ\cos\varphi=VI\cos\varphi$.
4. $\cos\varphi$: **power factor**. $I\cos\varphi$ works, $I\sin\varphi$ runs to and fro: **wattless**.
5. With peaks: $\frac12V_0I_0\cos\varphi$.
6. Greatest power when you change $R$: $R=\lvert X\rvert$. When you change $f$: resonance.

**⭐ Result**

$$\boxed{P=VI\cos\varphi=I^2R\qquad\cos\varphi=\frac RZ}$$

**🔍 Test it**

$R$ only: $\varphi=0$: $P=VI$. Correct.

**⚠️ A common wrong idea**

"A coil in series with a lamp wastes as much as a resistor." It lowers the voltage without heat: that is a **choke**.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A circuit takes $5$ A from $200$ V and only $600$ W. How?

*Answer:* Power factor $0.6$: a part of the current is wattless.

**Step 1 (easy).** $V=100$ V, $Z=50\ \Omega$, $R=30\ \Omega$. Power?

*Answer:* $I=2$ A: $\mathbf{120}$ W.

**Step 2 (medium).** $v=200\sin\omega t$, $i=4\sin(\omega t-60°)$. Power?

*Answer:* $\frac12\cdot800\cdot\frac12=\mathbf{200}$ W.

**Step 3 (hard).** A coil takes $400$ W and $4$ A from $200$ V. Its $R$ and $X_L$?

*Answer:* $R=25\ \Omega$, $Z=50\ \Omega$: $X_L=\mathbf{43\ \Omega}$.

</details>

🎯 **More of this kind:** [A5](./02-solved-numericals.md#a5--black-box) · [A6](./02-solved-numericals.md#a6--added-capacitor) · [B8](./02-solved-numericals.md#b8--its-power) · [M4](./02-solved-numericals.md#m4--lamp-with-a-choke) · [M5](./02-solved-numericals.md#m5--off-and-at-resonance) · [M11](./02-solved-numericals.md#m11--wattless) · [P7](./03-practice.md#p7--power-factor) · [P15](./03-practice.md#p15--power) · [P24](./03-practice.md#p24--equal) · [P34](./03-practice.md#p34--best-resistor) · [P40](./03-practice.md#p40--inside-the-box) · [P44](./03-practice.md#p44--heat-in-a-coil)

---

<a id="l8"></a>
## 8. The transformer

![8. The transformer](./assets/learn/l8.webp)

🎬 **Moving picture.** The same changing flux goes through all turns. Twice as many turns: twice the voltage.

![Moving picture: trafo](./assets/anim/trafo.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The line on the big towers has $400{,}000$ V, your charger gives $5$ V. No moving part, nearly no loss. Only two coils on one ring of iron.


**🤔 Think**

1. AC in coil 1: changing flux in the iron.
2. The **same** flux goes through every turn of both coils: each turn gets the same $\frac{d\Phi}{dt}$.
3. So voltage $\propto$ number of turns.
4. Energy: what goes in comes out: $V_pI_p=V_sI_s$. High voltage, small current.
5. A long line has the loss $I^2R$. Ten times the voltage: a tenth of the current: a hundredth of the loss.
6. A resistor $R$ on the secondary looks from the primary like $R\left(\frac{N_p}{N_s}\right)^2$.

**⭐ Result**

$$\boxed{\frac{V_s}{V_p}=\frac{N_s}{N_p}=\frac{I_p}{I_s}}$$

**🔍 Test it**

Equal turns: $1:1$. Correct.

**⚠️ A common wrong idea**

"A step-up transformer gives more energy." More voltage, less current, the same power.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Somebody puts a transformer for $220$ V AC on $220$ V DC. What happens?

*Answer:* No changing flux, no counter-voltage: only the small wire resistance: huge current, it burns.

**Step 1 (easy).** $1000$ turns on $200$ V, secondary $50$ turns. $V_s$?

*Answer:* $\mathbf{10}$ V.

**Step 2 (medium).** The secondary gives $5$ A. Primary current (ideal)?

*Answer:* $\mathbf{0.25}$ A.

**Step 3 (hard).** A town takes $100$ kW at $200$ V over a line of $0.02\ \Omega$. Loss? And at $2000$ V?

*Answer:* $500$ A: $\mathbf{5}$ **kW**. $50$ A: $\mathbf{50}$ **W**.

</details>

🎯 **More of this kind:** [A11](./02-solved-numericals.md#a11--loudspeaker) · [B11](./02-solved-numericals.md#b11--turns) · [B12](./02-solved-numericals.md#b12--bell-transformer) · [M7](./02-solved-numericals.md#m7--why-high-voltage) · [M8](./02-solved-numericals.md#m8--real-transformer) · [P11](./03-practice.md#p11--up) · [P12](./03-practice.md#p12--battery) · [P26](./03-practice.md#p26--efficiency) · [P27](./03-practice.md#p27--ten-times) · [P41](./03-practice.md#p41--seen-from-the-primary)

---

<a id="l9"></a>
## 9. A swing made of electricity

![9. A swing made of electricity](./assets/learn/l9.webp)

🎬 **Moving picture.** Capacitor, coil, capacitor the other way round, coil, and again.

![Moving picture: lc](./assets/anim/lc.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Pull a swing aside and let go. Height becomes speed, speed becomes height. Now charge a capacitor and let it go through a coil.


**🤔 Think**

1. No source: $\frac qC+L\frac{di}{dt}=0$, with $i=\frac{dq}{dt}$: $\ddot q=-\frac1{LC}q$.
2. That is the equation of a spring: $\omega_0=\frac1{\sqrt{LC}}$.
3. $q=q_0\cos\omega_0t$, $i=-\omega_0q_0\sin\omega_0t$.
4. At $\frac T4$ the capacitor is empty, but the current is greatest and goes on: the coil is inertia.
5. $\frac{q^2}{2C}+\frac12Li^2=\frac{q_0^2}{2C}$.
6. A small $R$: the swing dies slowly.

**⭐ Result**

$$\boxed{q=q_0\cos\omega_0t\qquad I_0=\omega_0q_0\qquad\omega_0=\frac1{\sqrt{LC}}}$$

**🔍 Test it**

$\frac12LI_0^2=\frac12L\frac{q_0^2}{LC}=\frac{q_0^2}{2C}$. Correct.

**⚠️ A common wrong idea**

"When the capacitor is empty the current stops." It is greatest then.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How often in one period is the coil full of energy?

*Answer:* Twice (current to the right and to the left).

**Step 1 (easy).** $L=1$ mH, $C=10\ \mathrm{\mu F}$. $\omega_0$?

*Answer:* $\mathbf{10^4}$ rad/s.

**Step 2 (medium).** It was charged to $20$ V. Greatest current?

*Answer:* $q_0=2\times10^{-4}$ C: $\mathbf{2}$ **A**.

**Step 3 (hard).** Current when the capacitor has still $12$ V?

*Answer:* $\sqrt{1-0.6^2}=0.8$: $\mathbf{1.6}$ **A**.

</details>

🎯 **More of this kind:** [A8](./02-solved-numericals.md#a8--two-capacitors) · [A10](./02-solved-numericals.md#a10--dying-swing) · [B13](./02-solved-numericals.md#b13--lc-circuit) · [M14](./02-solved-numericals.md#m14--swinging-charge) · [P28](./03-practice.md#p28--greatest-current) · [P33](./03-practice.md#p33--half-and-half) · [P42](./03-practice.md#p42--charge-at-sharing)

---

<a id="l10"></a>
## 10. Other shapes, and AC on DC

![10. Other shapes, and AC on DC](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The current of a charger is not a nice sine. A meter still wants one number. There is only one recipe: **square, mean, root**.


**🤔 Think**

1. Half-wave rectified: half of the time nothing: mean square $\frac{I_0^2}4$: rms $\frac{I_0}2$.
2. Straight lines (triangle): mean of $x^2$ is $\frac13$: rms $\frac{I_0}{\sqrt3}$.
3. DC $a$ + AC: $(a+s)^2=a^2+2as+s^2$. The mixed part has mean $0$: $\sqrt{a^2+b^2}$.
4. Two **different** frequencies: mixed part again $0$: squares add.
5. Two sines of the **same** frequency: first add as arrows, then divide by $\sqrt2$.
6. Circuit with DC and AC: solve twice. For DC the coil is a wire and the capacitor a gap.

**⭐ Result**

$$\boxed{I_{rms}=\sqrt{\overline{i^2}}\qquad\text{DC + AC: }\sqrt{a^2+b^2}}$$

**🔍 Test it**

$a=0$: only AC. $b=0$: only DC. Correct.

**⚠️ A common wrong idea**

$\frac1{\sqrt2}$ for every curve.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which has the larger rms at the same peak: square or triangle wave?

*Answer:* The square wave: it is always at the top.

**Step 1 (easy).** $i=6+8\sqrt2\sin\omega t$. rms?

*Answer:* $\mathbf{10}$.

**Step 2 (medium).** A current is $4$ A for a quarter of the time, else $0$. rms and mean?

*Answer:* $\sqrt{\frac{16}4}=\mathbf2$ A; $\mathbf1$ A.

**Step 3 (hard).** $v=20+30\sin\omega t$ on $R=10\ \Omega$ in series with a capacitor of $X_C=10\ \Omega$. Power?

*Answer:* DC blocked. AC: $\frac12\cdot\frac{900}{200}\cdot10=\mathbf{22.5}$ **W**.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4--ac-and-dc-on-a-coil) · [A15](./02-solved-numericals.md#a15--sum-of-sines) · [M9](./02-solved-numericals.md#m9--ac-on-top-of-dc) · [M13](./02-solved-numericals.md#m13--other-shapes) · [P30](./03-practice.md#p30--dc-and-ac) · [P37](./03-practice.md#p37--rectified) · [P39](./03-practice.md#p39--triangle)

---

<a id="l11"></a>
## 11. Side by side

![11. Side by side](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

In a row the current was common. Side by side the **voltage** is common. So turn the picture round: draw $V$ to the right and add the currents.


**🤔 Think**

1. $I_R=\frac VR$ along $V$. $I_L=\frac V{X_L}$ behind: down. $I_C=\frac V{X_C}$ ahead: up.
2. $I=\sqrt{I_R^2+(I_C-I_L)^2}$.
3. $X_L=X_C$: coil and capacitor feed each other, the source gives nothing for them: total current **smallest**.
4. The power in $R$ is $\frac{V^2}R$, whatever $L$ and $C$ do.
5. Mixed branches ($R_1$ with $L$, $R_2$ with $C$): each branch alone: working part and wattless part. Then add the parts.

**⭐ Result**

$$\boxed{I=\sqrt{I_R^2+(I_C-I_L)^2}}$$

**🔍 Test it**

Only $R$: $I=\frac VR$. Correct.

**⚠️ A common wrong idea**

"Parallel resonance: greatest power" (one of the posters). The power in $R$ does not change at all.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Series resonance gives the greatest current. Parallel resonance?

*Answer:* The smallest current from the source.

**Step 1 (easy).** $I_R=6$ A, $I_L=8$ A. Total?

*Answer:* $\mathbf{10}$ A.

**Step 2 (medium).** A capacitor is added with $I_C=8$ A. Total?

*Answer:* $\mathbf{6}$ A.

**Step 3 (hard).** Branch 1: $R=3$, $X_L=4$. Branch 2: $R=4$, $X_C=3$ (all in $\Omega$), $50$ V. Total current?

*Answer:* Each $10$ A: working $6+8=14$, wattless $-8+6=-2$: $\mathbf{14.1}$ **A**.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--three-branches) · [A2](./02-solved-numericals.md#a2--two-mixed-branches) · [M15](./02-solved-numericals.md#m15--r-and-l-in-parallel) · [P35](./03-practice.md#p35--parallel-l-and-c)

---

<a id="l12"></a>
## 12. Helping a motor

![12. Helping a motor](./assets/learn/l12.webp)

🎬 **Moving picture.** The capacitor grows. Its current cancels the wattless current of the motor. The line has less to carry.

![Moving picture: helper](./assets/anim/helper.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A motor takes $25$ A from the line, but only $15$ A do work. The other $20$ A run to and fro and heat the wires. A capacitor beside the motor can lend them.


**🤔 Think**

1. Motor current: working part $I\cos\varphi$, wattless part $I\sin\varphi$ (down).
2. A capacitor in parallel takes a wattless current **up**: $\omega CV$.
3. Equal: $\omega CV=I\sin\varphi$. With $P=VI\cos\varphi$: $C=\frac{P\tan\varphi}{\omega V^2}$.
4. The motor still has the same voltage and the same current. Only the **line** carries less.
5. In series it would work, too, but the motor would get a different voltage.

**⭐ Result**

$$\boxed{C=\frac{P\tan\varphi}{\omega V^2}}$$

**🔍 Test it**

$\varphi=0$: nothing to help: $C=0$. Correct.

**⚠️ A common wrong idea**

"The capacitor makes the motor use less power." $P$ is the same. The loss in the line is smaller.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Too large a capacitor: what happens?

*Answer:* Now the capacitor current is left over: the line current grows again.

**Step 1 (easy).** Motor: $1$ kW, $\tan\varphi=1$, $V=200$ V, $\omega=314$. $C$?

*Answer:* $\frac{1000}{314\cdot4\times10^4}=\mathbf{80\ \mu F}$.

**Step 2 (medium).** Line current before and after?

*Answer:* $\frac{1000}{200\cdot0.707}=\mathbf{7.1}$ A; $\mathbf{5.0}$ A.

**Step 3 (hard).** By which factor does the loss in the line fall?

*Answer:* $\left(\frac5{7.07}\right)^2$: **half**.

</details>

🎯 **More of this kind:** [A3](./02-solved-numericals.md#a3--help-for-a-motor) · [P36](./03-practice.md#p36--make-it-1)

---

<a id="l13"></a>
## 13. The tool for everything

![13. The tool for everything](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

All these arrows with angles: is there a way to calculate with them like with numbers? Yes: complex numbers. $j$ means "turn by $90°$".


**🤔 Think**

1. Resistor: $R$. Coil: voltage ahead by $90°$: $j\omega L$. Capacitor: behind: $-\frac j{\omega C}=\frac1{j\omega C}$.
2. Series: add. Parallel: $\frac1Z=\frac1{Z_1}+\frac1{Z_2}$. Everything as with resistors!
3. At the end: $\lvert Z\rvert$ gives the size, the angle of $Z$ is $\varphi$.
4. Current of a branch: $I=\frac VZ$. Its real part works.
5. Half power in the series circuit: $\omega L-\frac1{\omega C}=\pm R$: a quadratic equation: $\omega=\sqrt{\omega_0^2+\left(\frac R{2L}\right)^2}\pm\frac R{2L}$.

**⭐ Result**

$$\boxed{Z_R=R\qquad Z_L=j\omega L\qquad Z_C=\frac1{j\omega C}}$$

**🔍 Test it**

Series LCR: $R+j\left(\omega L-\frac1{\omega C}\right)$: size $\sqrt{R^2+(X_L-X_C)^2}$. Correct.

**⚠️ A common wrong idea**

Adding $\lvert Z_1\rvert+\lvert Z_2\rvert$. First add the complex numbers, then take the size.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What does multiplying by $j$ twice mean?

*Answer:* Turn by $180°$: $j^2=-1$: coil and capacitor are opposite.

**Step 1 (easy).** $Z=3+4j$ (in $\Omega$). Size and angle?

*Answer:* $\mathbf{5\ \Omega}$, $\mathbf{53°}$.

**Step 2 (medium).** $R=10\ \Omega$ parallel to $X_L=10\ \Omega$. $Z$?

*Answer:* $\frac{10\cdot10j}{10+10j}=\frac{100j(10-10j)}{200}=\mathbf{5+5j}$: $\mathbf{7.1\ \Omega}$, $45°$.

**Step 3 (hard).** A coil ($R$, $L$) parallel to $C$. At which $\omega$ is the total current in phase with $V$?

*Answer:* Imaginary part of $\frac1{R+j\omega L}+j\omega C$ zero: $\omega^2=\mathbf{\frac1{LC}-\frac{R^2}{L^2}}$.

</details>

🎯 **More of this kind:** [A9](./02-solved-numericals.md#a9--largest-capacitor-voltage) · [A12](./02-solved-numericals.md#a12--edges-of-the-band)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
