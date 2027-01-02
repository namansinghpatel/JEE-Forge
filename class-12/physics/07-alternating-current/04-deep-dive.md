# Alternating Current — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $\omega=2\pi f$; for $50$ Hz: $\omega=314$ per second. Numbers without a word are **rms** values.

> 🎮 **Play the chapter:** [Radio Rainbow](https://namansinghpatel.github.io/JEE-Forge/play/alternating-current.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [What "230 volts" means](#what-a-socket-means)
2. [The late coil, the early capacitor](#1-why-does-the-coil-current-co)
3. [Two resistances that depend on the rhythm](#reactance)
4. [The triangle](#impedance)
5. [Power: only the part in step](#power)
6. [Resonance: push in the right rhythm](#3-the-swing-and-the-circuit)
7. [Side by side](#branches)
8. [From the power station to the phone](#5-one-line-of-15-ohm)
9. [Around us](#6-around-us)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="what-a-socket-means"></a>
## 🤿 1. What "230 volts" means

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** heat in a resistor: $i^2R$.<br>
**The next question:** the current goes to and fro. Which number describes it?

🎬 Blue: the current. Red: its square. The square is never negative, and its mean is half of the peak.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The square and its mean">

<img src="./assets/deep/depth1.webp" width="600" alt="1. rms value">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $i=I_0\sin\omega t$. The mean over a round is **zero**. But a heater gets hot!

**Step 2.** Heat goes with $i^2$. The mean of $\sin^2$ is $\dfrac12$.

**Step 3.** **rms:** the direct current that gives the same heat: $I=\dfrac{I_0}{\sqrt2}$.

**Step 4.** The socket: $230$ V is rms. Peak: $325$ V.

**Step 5.** Meters, fuses and bulbs all mean rms.

**⭐ Result.** $I=\dfrac{I_0}{\sqrt2}=0.707\thinspace I_0$

**📎 Also useful.**

- Mean over **half** a round: $\dfrac{2I_0}\pi=0.637\thinspace I_0$.
- DC and AC together: $I^2=I_{dc}^2+\dfrac{I_0^2}2$.
- Sine and cosine together: $a\sin\omega t+b\cos\omega t$: peak $\sqrt{a^2+b^2}$.
- Half-wave rectified: rms $\dfrac{I_0}2$. Full wave: $\dfrac{I_0}{\sqrt2}$. Triangle: $\dfrac{I_0}{\sqrt3}$. Square: $I_0$.
- $50$ Hz: $100$ times a second the direction changes.

</details>

> 🟡 **Key idea:** rms: square, mean, root. In this order backwards: **r**oot of the **m**ean of the **s**quare.

> 🟢 **Tip:** $50$ Hz: one round $20$ ms, from zero to peak $5$ ms.

> 🔴 **Careful:** First question of every task: rms or peak?



### ✋ Your turn

$v=282\sin(314t)$. rms and frequency?

<details><summary>💡 Hint</summary>

$\div\sqrt2$, $\div2\pi$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{200}$ **V**, $\mathbf{50}$ **Hz**.

</details>

### 🎓 Exam level

$i=3+4\sqrt2\sin\omega t$ flows through $10\ \Omega$. (a) What does an rms meter show? (b) Mean power? (c) What does a meter for direct current (moving coil) show?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

The mixed term has the mean zero.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\sqrt{9+16}=\mathbf5$ **A**.

**(b)** $25\cdot10=\mathbf{250}$ **W**.

**(c)** the mean: $\mathbf3$ **A**.

**🔍 Test.** Heat apart: $90$ W (DC) $+160$ W (AC) $=250$ W. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B14](./02-solved-numericals.md#b14) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [M13](./02-solved-numericals.md#m13) · [A15](./02-solved-numericals.md#a15) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P16](./03-practice.md#p16) · [P25](./03-practice.md#p25) · [P30](./03-practice.md#p30) · [P37](./03-practice.md#p37) · [P39](./03-practice.md#p39) · [JM1](./06-iit-jee.md#jm1) · [JM3](./06-iit-jee.md#jm3)

⬇️ **Why go deeper?** In a resistor current and voltage walk together. In a coil they do not.

---

<a id="1-why-does-the-coil-current-co"></a>
## 🤿 2. The late coil, the early capacitor

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $v=L\dfrac{di}{dt}$ and $i=C\dfrac{dv}{dt}$.<br>
**The next question:** why does the coil current come late?

🎬 Left the turning arrows, right their heights. Red is always a quarter behind blue, green a quarter ahead.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Who is late, who is early">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Phase of coil and capacitor">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Coil:** the voltage tells how fast the current **grows**, not how large it is.

**Step 2.** While $v$ is positive, $i$ keeps growing. It is greatest when $v$ goes through zero: a quarter **late**.

**Step 3.** **Capacitor:** $i=C\dfrac{dv}{dt}$: the current is greatest while the voltage changes fastest, at $v=0$: a quarter **early**.

**Step 4.** Draw each sine as a turning arrow (**phasor**). Its height is the value now.

**Step 5.** Arrows add like forces. That replaces all trigonometry.

**⭐ Result.** coil: $i$ lags $90^\circ$, $\quad$ capacitor: $i$ leads $90^\circ$

**📎 Also useful.**

- Memory word: **CIVIL**: in **C**, **I** before **V**; **V** before **I** in **L**.
- Energy swings in and out: no mean power in an ideal coil or capacitor.

</details>

> 🟡 **Key idea:** Coil = inertia: first the push, then the motion. Capacitor = bucket: first the flow, then the level.

> 🟢 **Tip:** $-\cos\omega t=\sin(\omega t-90^\circ)$.

> 🔴 **Careful:** Late and early always compare the **current** with the voltage.



### ✋ Your turn

At a coil $v=V_0\cos\omega t$. Write $i$.

<details><summary>💡 Hint</summary>

Quarter late.

</details>

<details><summary>✅ Answer</summary>

$i=I_0\sin\omega t$.

</details>

### 🎓 Exam level

$v=100\sin(500t)$ lies on (a) a coil of $0.2$ H, (b) a capacitor of $20\ \mathrm{\mu F}$, (c) both side by side. Current each time?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\omega L$ and $\dfrac1{\omega C}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $100\ \Omega$: $\mathbf{i=-1\cos(500t)}$ A.

**(b)** $100\ \Omega$: $\mathbf{i=+1\cos(500t)}$ A.

**(c)** $\mathbf0$ from the source!

**🔍 Test.** In (c) $1$ A runs in a circle through both. The source does nothing. Right.

</details>

🎯 **More of this kind:** [P6](./03-practice.md#p6) · [P12](./03-practice.md#p12) · [JM2](./06-iit-jee.md#jm2)

⬇️ **Why go deeper?** And how large is the current?

---

<a id="reactance"></a>
## 🤿 3. Two resistances that depend on the rhythm

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** quarter late, quarter early.<br>
**The next question:** how strongly do they hold the current back?

🎬 The line wanders through the frequencies. The coil hates fast, the capacitor hates slow.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Resistance against frequency">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Reactance against frequency">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Coil: $V_0=\omega LI_0$: reactance $X_L=\omega L$. Faster rhythm: harder to follow.

**Step 2.** Capacitor: $X_C=\dfrac1{\omega C}$. Faster: less charge needed at a time, easier.

**Step 3.** DC ($f=0$): the coil is a wire, the capacitor a gap.

**Step 4.** Very high $f$: the coil is a gap, the capacitor a wire.

**Step 5.** They are equal at one single frequency.

**⭐ Result.** $X_L=\omega L,\qquad X_C=\dfrac1{\omega C}$

**📎 Also useful.**

- Loudspeaker box: coil in front of the low-tone speaker, capacitor in front of the high-tone speaker.
- "Blocks DC, lets AC pass": capacitor.
- Dielectric pushed into the capacitor: $C$ up, $X_C$ down, lamp brighter. Iron core into the coil: lamp darker.

</details>

> 🟡 **Key idea:** $X_L$ grows with $f$, $X_C$ falls with $f$, $R$ does not care.

> 🟢 **Tip:** Want to compare two frequencies? Only multiply or divide, no new calculation.

> 🔴 **Careful:** $X$ compares rms with rms (or peak with peak), never values of one moment.



### ✋ Your turn

$L=0.1$ H and $C=100\ \mathrm{\mu F}$ at $50$ Hz?

<details><summary>💡 Hint</summary>

$\omega=314$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{31.4}\ \Omega$ and $\mathbf{31.8}\ \Omega$.

</details>

### 🎓 Exam level

At $50$ Hz a coil has $20\ \Omega$ and a capacitor $80\ \Omega$. At which frequency are they equal, and how large are they there?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$X_L\propto f$, $X_C\propto\dfrac1f$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$20k=\dfrac{80}k$: $k=2$: $\mathbf{100}$ **Hz**, both $\mathbf{40\ \Omega}$.

**🔍 Test.** $\sqrt{20\cdot80}=40=\sqrt{\dfrac LC}$, the same at every frequency. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** All three in one row: what is the total?

---

<a id="impedance"></a>
## 🤿 4. The triangle

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** three arrows at right angles.<br>
**The next question:** three voltmeters show $120$, $280$ and $120$ V. What does the source give?

🎬 All arrows turn together, like the hands of one clock. Blue is the sum of the other three.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Voltages as arrows">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Phasors of a series circuit">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In a row: the same current. Take it as the base.

**Step 2.** $V_R$ along it, $V_L$ a quarter ahead, $V_C$ a quarter behind.

**Step 3.** $V_L$ and $V_C$ are opposite: only $V_L-V_C$ is left.

**Step 4.** Pythagoras: $V=\sqrt{V_R^2+(V_L-V_C)^2}$.

**Step 5.** Divide by $I$: **impedance** $Z=\sqrt{R^2+(X_L-X_C)^2}$, $\tan\varphi=\dfrac{X_L-X_C}R$.

**⭐ Result.** $Z=\sqrt{R^2+(X_L-X_C)^2},\qquad I=\dfrac VZ$

**📎 Also useful.**

<a id="2-a-plan-for-every-question"></a>

**A plan for every question of this chapter**

| You see | Do |
|---|---|
| numbers without a word | they are rms |
| series | $X_L$, $X_C$, $Z$, $I$, then everything |
| voltages at $R$, $L$, $C$ | Pythagoras with $V_L-V_C$ |
| DC test and AC test of a coil | DC gives $R$, AC gives $Z$ |
| "power" | only $R$ takes it: $I^2R$ |
| greatest current | resonance |
| parallel | add currents as arrows |
| AC and DC together | one after the other |
| $v$ and $i$ as sines | read the angle, $\frac12V_0I_0\cos\varphi$ |

- Real coil: $R$ and $L$ in a row.
- Seen on a voltmeter: $V_L$ can be **larger** than the source.

</details>

> 🟡 **Key idea:** One triangle for voltages, the same triangle for $R$, $X$, $Z$, the same for powers.

> 🟢 **Tip:** Look for $3$-$4$-$5$ and $5$-$12$-$13$: examiners love them.

> 🔴 **Careful:** Never add $V_R+V_L+V_C$ as numbers.



### ✋ Your turn

$R=30$, $X_L=70$, $X_C=30\ \Omega$, $200$ V. $Z$, $I$, $V_L$?

<details><summary>💡 Hint</summary>

$3$-$4$-$5$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{50\ \Omega}$, $\mathbf4$ **A**, $\mathbf{280}$ **V**.

</details>

### 🎓 Exam level

A coil takes $4$ A from $12$ V DC, but only $2.4$ A from $12$ V, $50$ Hz AC. Find $R$ and $L$. Which capacitor in a row gives $4$ A on AC again?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

DC gives $R$, AC gives $Z$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$R=3\ \Omega$, $Z=5\ \Omega$, $X_L=4\ \Omega$: $L=\dfrac4{314}=\mathbf{12.7}$ **mH**.

$X_C=4\ \Omega$: $C=\dfrac1{314\cdot4}=\mathbf{796\ \mu F}$.

**🔍 Test.** Then only $R=3\ \Omega$ is left: $4$ A. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M5](./02-solved-numericals.md#m5) · [A6](./02-solved-numericals.md#a6) · [A11](./02-solved-numericals.md#a11) · [A14](./02-solved-numericals.md#a14) · [P8](./03-practice.md#p8) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P22](./03-practice.md#p22) · [P24](./03-practice.md#p24) · [P28](./03-practice.md#p28) · [P31](./03-practice.md#p31) · [P38](./03-practice.md#p38) · [JM7](./06-iit-jee.md#jm7) · [JA3](./06-iit-jee.md#ja3) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** Which part of this costs money?

---

<a id="power"></a>
## 🤿 5. Power: only the part in step

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** $Z$ and $\varphi$.<br>
**The next question:** what does the electricity meter count?

🎬 The phase angle wanders from $0^\circ$ to $90^\circ$ and back. At $90^\circ$ green and red are equal: nothing is used.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Power with a phase angle">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Power factor">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** At each moment $p=vi$. With a phase angle it is sometimes **negative**: energy flows back.

**Step 2.** Mean: $P=VI\cos\varphi$. Only the current part in step with the voltage counts.

**Step 3.** $\cos\varphi=\dfrac RZ$: the **power factor**.

**Step 4.** So $P=I^2R$: only $R$ uses energy.

**Step 5.** $I\sin\varphi$ is the **wattless** current: it only loads the lines.

**⭐ Result.** $P=VI\cos\varphi=I^2R$

**📎 Also useful.**

- $v=V_0\sin\omega t$, $i=I_0\sin(\omega t-\varphi)$: $P=\dfrac12V_0I_0\cos\varphi$.
- Greatest power for a variable $R$ with fixed $X$: $R=|X|$, then $\varphi=45^\circ$, $P=\dfrac{V^2}{2R}$.
- **Choke:** it dims a lamp without heat loss.
- Power factor made $1$: add a capacitor.

</details>

> 🟡 **Key idea:** Power needs current **in step** with the voltage.

> 🟢 **Tip:** $I^2R$ with the rms current is the safest formula.

> 🔴 **Careful:** $\dfrac{V^2}R$ only if $V$ is the voltage **at the resistor**.



### ✋ Your turn

$200$ V, $4$ A, $R=30\ \Omega$, $Z=50\ \Omega$. Power, power factor?

<details><summary>💡 Hint</summary>

$I^2R$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{480}$ **W**, $\mathbf{0.6}$.

</details>

### 🎓 Exam level

A lamp for $100$ V and $5$ A shall burn on $200$ V, $50$ Hz. (a) Which choke (ideal coil)? (b) What would a resistor instead of it waste?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$V_L$ with Pythagoras.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $V_L=\sqrt{200^2-100^2}=173$ V, $X_L=34.6\ \Omega$, $L=\mathbf{0.11}$ **H**.

**(b)** $100\ \mathrm{V}\cdot5\ \mathrm{A}=\mathbf{500}$ **W** of heat.

**🔍 Test.** Lamp $R=20\ \Omega$, $Z=\sqrt{20^2+34.6^2}=40\ \Omega$: $5$ A. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [M4](./02-solved-numericals.md#m4) · [M11](./02-solved-numericals.md#m11) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [A13](./02-solved-numericals.md#a13) · [P7](./03-practice.md#p7) · [P15](./03-practice.md#p15) · [P17](./03-practice.md#p17) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P36](./03-practice.md#p36) · [P40](./03-practice.md#p40) · [P44](./03-practice.md#p44) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** When does the largest current flow?

---

<a id="3-the-swing-and-the-circuit"></a>
## 🤿 6. Resonance: push in the right rhythm

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $X_L$ grows, $X_C$ falls.<br>
**The next question:** what happens where they are equal?

🎬 The green point runs through the frequencies. At $f_0$ it shoots up.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Resonance">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Resonance curve">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $X_L=X_C$: they cancel. $Z=R$, the smallest possible.

**Step 2.** $\omega_0=\dfrac1{\sqrt{LC}}$. Current greatest: $\dfrac VR$, in step with the voltage.

**Step 3.** A charged capacitor with a coil alone **swings** at this $\omega_0$.

**Step 4.** Sharpness: $Q=\dfrac{\omega_0L}R$, width $\Delta\omega=\dfrac RL$.

**Step 5.** At resonance $V_L=V_C=Q\cdot V$: much more than the source.

**⭐ Result.** $f_0=\dfrac1{2\pi\sqrt{LC}},\qquad Q=\dfrac{\omega_0L}R$

**📎 Also useful.**

| Swinging mass | LC circuit |
|---|---|
| $x$ | $q$ |
| $v$ | $i$ |
| $m$ | $L$ |
| $k$ | $\frac1C$ |
| friction $b$ | $R$ |
| $\omega_0=\sqrt{\frac km}$ | $\omega_0=\frac1{\sqrt{LC}}$ |

Pushing a swing at its own rhythm is resonance.

<a id="4-how-can-vl-be-larger-than-th"></a>

**How can $V_L$ be larger than the source?** At resonance $V_L$ and $V_C$ are opposite at every moment. The source feels only $R$. Between coil and capacitor a large energy swings to and fro; the source only replaces what $R$ takes. With $Q=25$ and $230$ V: nearly $6000$ V at the capacitor. Dangerous!

- LC swing: $\dfrac{q_0^2}{2C}=\dfrac12LI_0^2$, so $I_0=\omega_0q_0$. With $R$: $q=q_0e^{-Rt/2L}$.
- Edges of the band: power half, $I=\dfrac{I_{\max}}{\sqrt2}$, $\varphi=\pm45^\circ$. $\omega_1\omega_2=\omega_0^2$.
- Below $f_0$ the capacitor wins, above it the coil.

</details>

> 🟡 **Key idea:** Resonance: coil and capacitor feed each other, the source only pays for $R$.

> 🟢 **Tip:** Four times $C$: half the frequency.

> 🔴 **Careful:** $\Delta\omega=\dfrac RL$, but $\Delta f=\dfrac R{2\pi L}$.



### ✋ Your turn

$L=0.1$ H, $C=10\ \mathrm{\mu F}$. $\omega_0$ and $f_0$?

<details><summary>💡 Hint</summary>

$LC=10^{-6}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{1000}$ **per s**, $\mathbf{159}$ **Hz**.

</details>

### 🎓 Exam level

The same with $R=4\ \Omega$ on $10$ V. (a) Greatest current? (b) Capacitor voltage then? (c) $Q$ and the width $\Delta\omega$? (d) Current at the edges of the band?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$Z=R$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{2.5}$ **A**. **(b)** $2.5\cdot100=\mathbf{250}$ **V**.

**(c)** $Q=\dfrac{100}4=\mathbf{25}$, $\Delta\omega=\dfrac4{0.1}=\mathbf{40}$ **per s**.

**(d)** $\dfrac{2.5}{\sqrt2}=\mathbf{1.77}$ **A**.

**🔍 Test.** $Q=\dfrac{\omega_0}{\Delta\omega}=\dfrac{1000}{40}=25$. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [B13](./02-solved-numericals.md#b13) · [M6](./02-solved-numericals.md#m6) · [M14](./02-solved-numericals.md#m14) · [A7](./02-solved-numericals.md#a7) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [A10](./02-solved-numericals.md#a10) · [A12](./02-solved-numericals.md#a12) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P21](./03-practice.md#p21) · [P23](./03-practice.md#p23) · [P29](./03-practice.md#p29) · [P32](./03-practice.md#p32) · [P42](./03-practice.md#p42) · [P45](./03-practice.md#p45) · [JM4](./06-iit-jee.md#jm4) · [JM8](./06-iit-jee.md#jm8) · [JA2](./06-iit-jee.md#ja2) · [JA6](./06-iit-jee.md#ja6) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** In a house everything stands side by side. Then the currents must be added.

---

<a id="branches"></a>
## 🤿 7. Side by side

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** add arrows.<br>
**The next question:** can more current in the branches mean less from the source?

🎬 The capacitor current grows and eats up the coil current. The blue total gets smaller and smaller.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Side by side: add currents">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Parallel circuits">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Side by side: the same **voltage**. Take it as the base.

**Step 2.** $I_R$ along it, $I_L$ a quarter behind, $I_C$ a quarter ahead.

**Step 3.** $I=\sqrt{I_R^2+(I_C-I_L)^2}$.

**Step 4.** At $I_C=I_L$: the source gives only $I_R$: the **smallest** current (the other way round than in a row!).

**Step 5.** Mixed branches: each branch has its own triangle. Then add both arrows.

**⭐ Result.** $I=\sqrt{I_R^2+(I_C-I_L)^2}$

**📎 Also useful.**

- Power factor of a motor made $1$: $\omega CV=I\sin\varphi$.
- Two sines with $90^\circ$ between them: Pythagoras. With any angle: parallelogram.
- Three phases in a town: $120^\circ$ apart. Between two of them: $\sqrt3\cdot230=400$ V.

</details>

> 🟡 **Key idea:** In a row: same current, add voltages. Side by side: same voltage, add currents.

> 🟢 **Tip:** Branch with $R=X$: $45^\circ$. Two such branches, one with coil, one with capacitor: $90^\circ$ apart.

> 🔴 **Careful:** Do not add impedances like resistors: $\dfrac1{Z_1}+\dfrac1{Z_2}$ is wrong without angles.



### ✋ Your turn

$120$ V on $R=40\ \Omega$ and a coil with $30\ \Omega$ side by side. Total current?

<details><summary>💡 Hint</summary>

$3$ A and $4$ A.

</details>

<details><summary>✅ Answer</summary>

$\mathbf5$ **A**.

</details>

### 🎓 Exam level

On $20$ V: branch 1 has $100\ \Omega$ and a capacitor with $100\ \Omega$, branch 2 has $50\ \Omega$ and a coil with $50\ \Omega$. Total current?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Each branch, then the angle.

</details>

<details><summary>✅ <b>Solution</b></summary>

$I_1=\dfrac{20}{141}=0.14$ A ($45^\circ$ ahead), $I_2=\dfrac{20}{70.7}=0.28$ A ($45^\circ$ behind): $90^\circ$ apart.

$I=\sqrt{0.14^2+0.28^2}=\mathbf{0.32}$ **A**.

**🔍 Test.** Power: $0.02\cdot100+0.08\cdot50=6$ W, and $VI\cos\varphi$ with $\cos\varphi=0.95$: $20\cdot0.316\cdot0.95=6$ W. Right.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12) · [M15](./02-solved-numericals.md#m15) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [P35](./03-practice.md#p35) · [JA1](./06-iit-jee.md#ja1) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** The energy comes from far away. Why do the lines carry such dangerous voltages?

---

<a id="5-one-line-of-15-ohm"></a>
## 🤿 8. From the power station to the phone

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** induction: voltage = turns $\times\dfrac{d\Phi}{dt}$.<br>
**The next question:** why high voltage on the way, low voltage at home?

🎬 The same flux goes through both coils. More turns, more voltage.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Transformer and line">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Transformer and line loss">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The same changing flux in both coils: $\dfrac{V_2}{V_1}=\dfrac{N_2}{N_1}$.

**Step 2.** Ideal: $V_1I_1=V_2I_2$, so $\dfrac{I_2}{I_1}=\dfrac{N_1}{N_2}$.

**Step 3.** Line loss $I^2R=\left(\dfrac PV\right)^2R$: goes with $\dfrac1{V^2}$.

**Step 4.** Seen from the primary, a load $R$ looks like $R\left(\dfrac{N_1}{N_2}\right)^2$.

**Step 5.** Real losses: copper heat, eddy currents, hysteresis, stray flux. Efficiency $\dfrac{P_2}{P_1}$.

**⭐ Result.** $\dfrac{V_2}{V_1}=\dfrac{N_2}{N_1}=\dfrac{I_1}{I_2},\qquad P_{\text{loss}}=\dfrac{P^2R}{V^2}$

**📎 Also useful.**

**One line of $15\ \Omega$:** a plant sends $800$ kW:

| Voltage | Current | Loss in the line |
|---|---|---|
| $4000$ V | $200$ A | $600$ kW |
| $40{,}000$ V | $20$ A | $6$ kW |

Ten times the voltage: a hundredth of the loss.

</details>

> 🟡 **Key idea:** A transformer changes the voltage. Energy and frequency stay.

> 🟢 **Tip:** Line of $10$ km: two wires, so $20$ km of wire.

> 🔴 **Careful:** No DC: constant flux, no voltage, and the primary burns.



### ✋ Your turn

$2300$ V with $4000$ turns shall become $230$ V. Secondary turns?

<details><summary>💡 Hint</summary>

Ratio.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{400}$.

</details>

### 🎓 Exam level

A transformer takes $5$ A at $2200$ V and gives $45$ A at $220$ V (loads are resistors). (a) Efficiency? (b) Turns ratio? (c) How many lamps of $100$ W can it feed?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Powers.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{9900}{11000}=\mathbf{90\ \%}$. **(b)** $\mathbf{10:1}$. **(c)** $\mathbf{99}$.

**🔍 Test.** Ideal it would give $50$ A. $45$ of $50$: $90\ \%$. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [B15](./02-solved-numericals.md#b15) · [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [P11](./03-practice.md#p11) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P41](./03-practice.md#p41) · [JM9](./06-iit-jee.md#jm9) · [JA9](./06-iit-jee.md#ja9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Radio, factory, fan: resonance and phase at work.

---

<a id="6-around-us"></a>
## 🤿 9. Around us

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** resonance, power factor.<br>
**The next question:** how does a radio pick one station out of hundreds?

🎬 The knob changes the capacitor. The sharp peak wanders from station to station.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Turning the knob of a radio">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Tuning a radio">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Radio:** turning the knob changes $C$. Only the station with $f=f_0$ gives a large current. Large $Q$: sharp choice.

**Step 2.** **Power factor in factories:** motors need wattless current. The company wants extra money for it, so rows of capacitors stand beside the motors.

**Step 3.** **Why $50$ Hz?** Lower: lamps flicker, transformers become heavy. Higher: more loss in cores and lines.

**Step 4.** Trains in some countries use $16.7$ Hz, planes $400$ Hz (light transformers).

**Step 5.** **Fan regulator:** the old one had resistors and got hot, the new one uses capacitors or electronics.

**⭐ Result.** tuning: $C=\dfrac1{4\pi^2f^2L}$

**📎 Also useful.**

- Metal detector at the airport: the metal changes $L$, the circuit falls out of resonance.
- Wireless charging: two circuits with the same $f_0$.

</details>

> 🟡 **Key idea:** Resonance is a filter: it picks one frequency out of many.

> 🔵 **Note:** Twice the frequency needs a quarter of the capacitance.



### ✋ Your turn

A radio has $L=0.2$ mH. Which $C$ for $1$ MHz?

<details><summary>💡 Hint</summary>

$\dfrac1{4\pi^2f^2L}$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac1{39.5\cdot10^{12}\cdot2\times10^{-4}}=\mathbf{127}$ **pF**.

</details>

### 🎓 Exam level

A motor takes $10$ A at $230$ V, $50$ Hz with $\cos\varphi=0.6$. (a) Power? (b) Which capacitor beside it makes the power factor $1$? (c) Line current then?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Wattless part.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{1380}$ **W**.

**(b)** $I\sin\varphi=8$ A $=\omega CV$: $C=\dfrac8{314\cdot230}=\mathbf{111\ \mu F}$.

**(c)** $10\cdot0.6=\mathbf6$ **A**.

**🔍 Test.** $230\cdot6=1380$ W: the same power with $6$ A instead of $10$ A. Right.

</details>

🎯 **More of this kind:** [A3](./02-solved-numericals.md#a3) · [P43](./03-practice.md#p43) · [P36](./03-practice.md#p36)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Sines are turning arrows | 1, 2, 4, 7 | Late, early, in step: add arrows, not numbers. |
| The rhythm decides | 3, 6, 9 | Coil and capacitor change with $f$; where they are equal, resonance. |
| Only the part in step costs energy | 5, 8 | $I^2R$ in the lamp, and $I^2R$ in the line. |

### 🏁 The last dive

$R=40\ \Omega$, $L=0.3$ H and $C=50\ \mathrm{\mu F}$ in a row on $v=100\sqrt2\sin(200t)$. (a) $X_L$, $X_C$, $Z$? (b) Current and phase? (c) Power? (d) At which $\omega$ is the current greatest, and how large is it? (e) $Q$? (f) A second capacitor shall bring resonance at $\omega=200$. How must it be joined, and how large?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. rms (depth 1).
2. Reactances, triangle (depths 3, 4).
3. $I^2R$ (depth 5).
4. Resonance (depth 6).
5. $C_{\text{total}}=\dfrac1{\omega^2L}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $60\ \Omega$, $100\ \Omega$, $Z=\sqrt{40^2+40^2}=\mathbf{56.6\ \Omega}$.

**(b)** $\dfrac{100}{56.6}=\mathbf{1.77}$ **A**, $45^\circ$ **ahead** (the capacitor wins).

**(c)** $3.125\cdot40=\mathbf{125}$ **W**.

**(d)** $\omega_0=\dfrac1{\sqrt{1.5\times10^{-5}}}=\mathbf{258}$ **per s**, $\mathbf{2.5}$ **A**.

**(e)** $\dfrac{258\cdot0.3}{40}=\mathbf{1.94}$.

**(f)** Needed: $C=\dfrac1{200^2\cdot0.3}=83.3\ \mathrm{\mu F}$: larger, so **side by side** with $\mathbf{33.3\ \mu F}$.

**🔍 Does it make sense?** (c) $VI\cos45^\circ=100\cdot1.77\cdot0.707=125$ W ✓. (d) is above $200$: below resonance the capacitor wins, as in (b) ✓

</details>

🎮 **Solved it alone? Now play the boss:** [Radio Rainbow](https://namansinghpatel.github.io/JEE-Forge/play/alternating-current.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **rms or peak?** Written next to every number?
- **Triangle.** Is $Z$ at least as large as $R$?
- **Limits.** $f\to0$ and $f\to\infty$: does your formula do the right thing?
- **Power.** $I^2R$ and $VI\cos\varphi$: the same?
- **Sign.** Coil: current late. Capacitor: early.

</details>

> 🟢 **Tip:** Draw the three arrows for every series circuit. It takes five seconds and prevents most mistakes.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] rms or peak?
> - [ ] Never add $V_R+V_L+V_C$ as numbers.
> - [ ] $X_C$ falls with $f$.
> - [ ] Power only in $R$.
> - [ ] Heat with the **rms** current, not with the mean.
> - [ ] Transformer: no DC. Frequency stays.
> - [ ] $\varphi$ sign: coil positive, capacitor negative.
> - [ ] $\Delta\omega=\frac RL$, but $\Delta f=\frac R{2\pi L}$.
> - [ ] A real coil has $R$ and $L$ in series.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
