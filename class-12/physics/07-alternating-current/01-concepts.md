# Alternating Current — Concepts

> **Class 12 · Physics · Chapter 7** — rms values, coil and capacitor on AC, phasors, the series LCR circuit, resonance, power factor, transformer and LC oscillations
> **Prerequisites:** inductor and L–R circuit (Chapter 6), capacitor (Chapter 2), circuits (Chapter 3), sine curves
> **JEE weightage:** High: one or two questions in every JEE Main paper (rms, impedance, resonance, power factor, transformer). In Advanced: parallel branches, AC with DC, LC oscillations with switches.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Peak, mean, rms](#1-peak-mean-rms)
2. [Resistor, coil, capacitor](#2-resistor-coil-capacitor)
3. [Phasors](#3-phasors)
4. [Series LCR circuit](#4-series-lcr-circuit)
5. [Resonance](#5-resonance)
6. [Sharpness](#6-sharpness)
7. [Power](#7-power)
8. [Transformer](#8-transformer)
9. [LC oscillations](#9-lc-oscillations)

**Advanced (JEE Main & Advanced depth):**

10. [Other wave forms](#10-other-wave-forms)
11. [Parallel branches](#11-parallel-branches)
12. [Better power factor](#12-better-power-factor)
13. [Complex numbers](#13-complex-numbers)
14. [Not exactly at resonance](#14-not-exactly-at-resonance)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Alternating Current concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "mains", "peak", "rms", a sine formula | $V=\frac{V_0}{\sqrt2}$, $\omega=2\pi f$ | [1](#1-peak-mean-rms) |
| only a coil or only a capacitor | $X_L=\omega L$, $X_C=\frac1{\omega C}$ | [2](#2-resistor-coil-capacitor) |
| "which is ahead", voltages that seem too large | arrows (phasors) | [3](#3-phasors) |
| $R$, $L$, $C$ in a row | $Z=\sqrt{R^2+(X_L-X_C)^2}$ | [4](#4-series-lcr-circuit) |
| "resonance", "greatest current" | $\omega_0=\frac1{\sqrt{LC}}$, $Z=R$ | [5](#5-resonance) |
| bandwidth, $Q$ | $Q=\frac{\omega_0L}R$, $\Delta\omega=\frac RL$ | [6](#6-sharpness) |
| watt, power factor, "wattless" | $VI\cos\varphi=I^2R$ | [7](#7-power) |
| turns, efficiency, power line | $\frac{V_s}{V_p}=\frac{N_s}{N_p}$; power in and out | [8](#8-transformer) |
| a charged capacitor meets a coil | energy swings, $I_0=\omega_0q_0$ | [9](#9-lc-oscillations) |
| DC + AC, triangle, half wave | square, mean, root; squares add | [10](#10-other-wave-forms) |
| branches side by side on AC | same voltage, add currents as arrows | [11](#11-parallel-branches) |
| "make the power factor $1$" | capacitor parallel, gives $P\tan\varphi$ | [12](#12-better-power-factor) |
| mixed networks | $j\omega L$, $\frac1{j\omega C}$ like resistors | [13](#13-complex-numbers) |
| same current at two frequencies, edges of the band | $\omega_1\omega_2=\omega_0^2$ | [14](#14-not-exactly-at-resonance) |

</details>

---

<a id="1-peak-mean-rms"></a>
## 1. Peak, mean, rms

![1. Peak, mean, rms](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{v=V_0\sin\omega t\qquad V_{rms}=\frac{V_0}{\sqrt2}=0.707V_0}$$

- rms: the direct current that gives the **same heat**
- mean over a full cycle: $0$. Over half a cycle: $\frac2\pi V_0=0.637V_0$
- "$220$ V, $50$ Hz": rms. Peak $311$ V. AC meters show rms

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- An AC value is given or asked.

**When does it fail?** "$220$ V" is the rms value, not the top.

**Do not mix it up with.** Peak $=\sqrt2\times$ rms. Mean over half a cycle $=\dfrac2\pi\times$ peak.

**Small example.** $i=2\sin(100\pi t)$?

$f=50$ Hz, rms $1.41$ A.

**30-second question.** Mean over a full cycle?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 1: 220 volts are not the top](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [B14](./02-solved-numericals.md#b14) [M10](./02-solved-numericals.md#m10) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3)

---

<a id="2-resistor-coil-capacitor"></a>
## 2. Resistor, coil, capacitor

![2. Resistor, coil, capacitor](./assets/cards/c2.webp)

🎬 **Moving picture.** The same voltage at a resistor, a coil and a capacitor. The coil current comes later, the capacitor current earlier.

![Moving picture: phase](./assets/anim/phase.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Resistor | Coil | Capacitor |
|---|---|---|---|
| resistance | $R$ | $X_L=\omega L$ | $X_C=\dfrac1{\omega C}$ |
| higher $f$ | same | larger | smaller |
| DC | $R$ | $0$ (wire) | $\infty$ (gap) |
| current | in phase | $90°$ **behind** $v$ | $90°$ **ahead of** $v$ |
| average power | $I^2R$ | $0$ | $0$ |

> [!TIP]
> **CIVIL**: in **C** the **I** is before **V**, **V** is before **I** in **L**.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- One pure element on AC.

**When does it fail?** Coil and capacitor take no mean power.

**Do not mix it up with.** Coil: blocks **high** frequency. Capacitor: blocks **low** frequency.

**Small example.** $X_L=10$ Ω at $50$ Hz: at $100$ Hz?

$20$ Ω.

**30-second question.** Coil: which one comes first, voltage or current?

<details><summary>Answer</summary>

The voltage, by $90°$.

</details>

</details>

📖 [Lesson 2: The coil: always late](./00-learn.md#l2), [Lesson 3: The capacitor: always early](./00-learn.md#l3) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [B15](./02-solved-numericals.md#b15) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA8](./06-iit-jee.md#ja8) [JM2](./06-iit-jee.md#jm2)

---

<a id="3-phasors"></a>
## 3. Phasors

![3. Phasors](./assets/cards/c3.webp)

🎬 **Moving picture.** The arrow turns, its height draws the sine curve.

![Moving picture: phasor](./assets/anim/phasor.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

An arrow of length $V_0$ turns with $\omega$. Its height is $v$. Voltages at the same moment add like **arrows**, not like numbers.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Voltages or currents with different phase.

**When does it fail?** Do not add rms values as plain numbers.

**Do not mix it up with.** $V_L$ up, $V_C$ down, $V_R$ to the right.

**Small example.** $V_R=3$ V, $V_L=4$ V?

$5$ V.

**30-second question.** $V_L=V_C$: total?

<details><summary>Answer</summary>

$V_R$.

</details>

</details>

📖 [Lesson 4: All three in a row](./00-learn.md#l4) · ✏️ [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [A14](./02-solved-numericals.md#a14) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7) [JM10](./06-iit-jee.md#jm10)

---

<a id="4-series-lcr-circuit"></a>
## 4. Series LCR circuit

![4. Series LCR circuit](./assets/cards/c4.webp)

🎬 **Moving picture.** Coil and capacitor work against each other. What is left makes with R a right-angled triangle.

![Moving picture: lcr](./assets/anim/lcr.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{Z=\sqrt{R^2+(X_L-X_C)^2}\qquad I=\frac VZ\qquad\tan\varphi=\frac{X_L-X_C}R}$$

$V=\sqrt{V_R^2+(V_L-V_C)^2}$. $X_L\gt X_C$: inductive, current behind. $X_C\gt X_L$: capacitive, current ahead.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- All in one row: same current.

**When does it fail?** $Z\ne R+X_L+X_C$.

**Do not mix it up with.** $X_L\gt X_C$: current behind. $X_C\gt X_L$: ahead.

**Small example.** $R=6$, $X_L=10$, $X_C=2$?

$10$ Ω.

**30-second question.** DC on a real coil shows?

<details><summary>Answer</summary>

Only $R$.

</details>

</details>

📖 [Lesson 4: All three in a row](./00-learn.md#l4) · ✏️ [B7](./02-solved-numericals.md#b7) [M1](./02-solved-numericals.md#m1) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7) [JM10](./06-iit-jee.md#jm10)

---

<a id="5-resonance"></a>
## 5. Resonance

![5. Resonance](./assets/cards/c5.webp)

🎬 **Moving picture.** The frequency is turned up slowly. The current is large only near the resonance.

![Moving picture: reso](./assets/anim/reso.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\omega_0=\frac1{\sqrt{LC}}\qquad f_0=\frac1{2\pi\sqrt{LC}}}$$

$X_L=X_C$, $Z=R$ (smallest), current greatest, $\varphi=0$. $V_L$ and $V_C$ cancel, but each can be much larger than $V$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- The source is tuned.

**When does it fail?** At resonance $V_L$ and $V_C$ are not zero: they cancel.

**Do not mix it up with.** Current greatest at $\omega_0$, whatever $R$ is.

**Small example.** $L=1$ H, $C=1$ μF?

$\omega_0=1000$ rad/s.

**30-second question.** Phase at resonance?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 5: Resonance: the right rhythm](./00-learn.md#l5) · ✏️ [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) [M5](./02-solved-numericals.md#m5) [A7](./02-solved-numericals.md#a7) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA2](./06-iit-jee.md#ja2) [JA6](./06-iit-jee.md#ja6)

---

<a id="6-sharpness"></a>
## 6. Sharpness

![6. Sharpness](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{Q=\frac{\omega_0L}R=\frac1R\sqrt{\frac LC}=\frac{\omega_0}{\Delta\omega}\qquad\Delta\omega=\frac RL}$$

At the two ends of $\Delta\omega$ the power is half, the current $\frac{I_{max}}{\sqrt2}$, $\varphi=\pm45°$. At resonance $V_L=V_C=QV$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- "Sharp", "bandwidth", "half power".

**When does it fail?** $\Delta\omega$ is the whole width, not one side.

**Do not mix it up with.** Small $R$: high and narrow.

**Small example.** $\omega_0=1000$, $Q=20$?

$\Delta\omega=50$ rad/s.

**30-second question.** At resonance $V_L=$?

<details><summary>Answer</summary>

$Q\cdot V$.

</details>

</details>

📖 [Lesson 6: Sharp or broad](./00-learn.md#l6) · ✏️ [B9](./02-solved-numericals.md#b9) [M6](./02-solved-numericals.md#m6) [A12](./02-solved-numericals.md#a12) · 🎓 [JA6](./06-iit-jee.md#ja6)

---

<a id="7-power"></a>
## 7. Power

![7. Power](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P=VI\cos\varphi=I^2R\qquad\cos\varphi=\frac RZ}$$

- $\cos\varphi$: **power factor**, $1$ for $R$ only and at resonance, $0$ for coil or capacitor alone
- $I\cos\varphi$ works, $I\sin\varphi$ is the **wattless** current

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Power of an AC circuit.

**When does it fail?** $VI$ alone is not the power.

**Do not mix it up with.** Only $R$ takes power.

**Small example.** $100$ V, $2$ A, $\cos\varphi=0.5$?

$100$ W.

**30-second question.** Pure coil: power factor?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 7: Who pays? Power](./00-learn.md#l7) · ✏️ [B8](./02-solved-numericals.md#b8) [M11](./02-solved-numericals.md#m11) [A5](./02-solved-numericals.md#a5) [A6](./02-solved-numericals.md#a6) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6) [JA4](./06-iit-jee.md#ja4)

---

<a id="8-transformer"></a>
## 8. Transformer

![8. Transformer](./assets/cards/c8.webp)

🎬 **Moving picture.** The current in the first coil makes a changing flux in the core, the flux makes a voltage in the second coil.

![Moving picture: trafo](./assets/anim/trafo.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac{V_s}{V_p}=\frac{N_s}{N_p}\qquad V_pI_p=V_sI_s\text{ (ideal)}}$$

Only with changing current. Efficiency $\eta=\dfrac{P_{out}}{P_{in}}$. Losses: heat in the copper, eddy currents, hysteresis, flux that leaks.

**Long lines:** high voltage, small current: loss $I^2R_{line}$ falls with $\dfrac1{V^2}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Transformer or long line.

**When does it fail?** A transformer does not work with DC.

**Do not mix it up with.** Voltage up, current down.

**Small example.** $100:1$, $0.1$ A primary?

$10$ A secondary (ideal).

**30-second question.** Voltage of the line × $10$: loss?

<details><summary>Answer</summary>

$\dfrac1{100}$.

</details>

</details>

📖 [Lesson 8: The transformer](./00-learn.md#l8) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M7](./02-solved-numericals.md#m7) [M8](./02-solved-numericals.md#m8) [A11](./02-solved-numericals.md#a11) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA9](./06-iit-jee.md#ja9)

---

<a id="9-lc-oscillations"></a>
## 9. LC oscillations

![9. LC oscillations](./assets/cards/c9.webp)

🎬 **Moving picture.** Energy goes from the capacitor to the coil and back, like a swing.

![Moving picture: lc](./assets/anim/lc.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Charged capacitor on a coil:
$$\boxed{q=q_0\cos\omega_0t\qquad I_0=\omega_0q_0\qquad\frac{q^2}{2C}+\frac12Li^2=\text{const}}$$

After $\frac T4$ all energy is in the coil, after $\frac T2$ the capacitor is charged the other way.

> [!NOTE]
> LC oscillations and $Q$ are at present not in the official list of JEE Main and CBSE. Check the list of your year.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- $L$ and $C$ without a source.

**When does it fail?** Charge and current are not greatest at the same time.

**Do not mix it up with.** Like a spring: $q$ is the place, $i$ the speed.

**Small example.** $q_0=1$ mC, $\omega_0=1000$?

$I_0=1$ A.

**30-second question.** First greatest current after?

<details><summary>Answer</summary>

$\dfrac T4$.

</details>

</details>

📖 [Lesson 9: A swing made of electricity](./00-learn.md#l9) · ✏️ [B13](./02-solved-numericals.md#b13) [M14](./02-solved-numericals.md#m14) [A8](./02-solved-numericals.md#a8) [A10](./02-solved-numericals.md#a10) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA7](./06-iit-jee.md#ja7) [JA8](./06-iit-jee.md#ja8)

---

<a id="10-other-wave-forms"></a>
## 10. Other wave forms

![10. Other wave forms](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

rms always: square, mean, root.

| Current | rms | mean |
|---|---|---|
| sine, half-wave rectified | $\dfrac{I_0}2$ | $\dfrac{I_0}\pi$ |
| square $\pm I_0$ | $I_0$ | $0$ |
| triangle $\pm I_0$ | $\dfrac{I_0}{\sqrt3}$ | $0$ |
| DC $a$ plus sine of rms $b$ | $\sqrt{a^2+b^2}$ | $a$ |
| two sines of **different** $f$ | $\sqrt{I_1^2+I_2^2}$ (rms) | $0$ |

**AC and DC together:** solve the circuit for each part alone, then add the **powers** in $R$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- The current is no simple sine.

**When does it fail?** $\sqrt2$ belongs only to the full sine.

**Do not mix it up with.** Different frequencies: **squares** add.

**Small example.** DC $6$ A + AC rms $8$ A?

$10$ A.

**30-second question.** Rms of a triangle wave?

<details><summary>Answer</summary>

$\dfrac{V_0}{\sqrt3}$.

</details>

</details>

📖 [Lesson 10: Other shapes, and AC on DC](./00-learn.md#l10) · ✏️ [M9](./02-solved-numericals.md#m9) [M13](./02-solved-numericals.md#m13) [A4](./02-solved-numericals.md#a4) [A15](./02-solved-numericals.md#a15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA10](./06-iit-jee.md#ja10)

---

<a id="11-parallel-branches"></a>
## 11. Parallel branches

![11. Parallel branches](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Same voltage. Draw $\vec V$ flat, currents as arrows: $I_R$ along $V$, $I_L$ down, $I_C$ up.
$$I=\sqrt{I_R^2+(I_C-I_L)^2}$$

$L\parallel C$ at resonance: current from the source $0$, impedance greatest. The power in a parallel $R$ is always $\dfrac{V^2}R$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Elements side by side.

**When does it fail?** The series formula for $Z$ does not hold.

**Do not mix it up with.** $I_L$ and $I_C$ are opposite, $I_R$ at right angles.

**Small example.** $I_R=6$ A, $I_C=8$ A?

$10$ A.

**30-second question.** $I_L=I_C$: source current?

<details><summary>Answer</summary>

$I_R$, the smallest.

</details>

</details>

📖 [Lesson 11: Side by side](./00-learn.md#l11) · ✏️ [M15](./02-solved-numericals.md#m15) [A1](./02-solved-numericals.md#a1) [A2](./02-solved-numericals.md#a2) · 🎓 [JA5](./06-iit-jee.md#ja5) [JA7](./06-iit-jee.md#ja7)

---

<a id="12-better-power-factor"></a>
## 12. Better power factor

![12. Better power factor](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A motor (inductive) takes the power $P$ at $\cos\varphi$. A capacitor in **parallel** delivers the wattless current:
$$C=\frac{P\tan\varphi}{\omega V^2}$$

The line carries less current, the motor feels no change.

**Choke:** a coil instead of a resistor lowers the voltage of a lamp with nearly no loss.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- A motor takes too much current.

**When does it fail?** In series the motor voltage would change.

**Do not mix it up with.** The motor does the same work, only the **line** carries less.

**Small example.** $1$ kW, $\tan\varphi=1$: needed?

$1000$ volt-ampere from the capacitor.

**30-second question.** Formula?

<details><summary>Answer</summary>

$C=\dfrac{P\tan\varphi}{\omega V^2}$.

</details>

</details>

📖 [Lesson 12: Helping a motor](./00-learn.md#l12) · ✏️ [A3](./02-solved-numericals.md#a3) · 🎓 [JM6](./06-iit-jee.md#jm6) [JA3](./06-iit-jee.md#ja3)

---

<a id="13-complex-numbers"></a>
## 13. Complex numbers

![13. Complex numbers](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$Z_R=R,\qquad Z_L=j\omega L,\qquad Z_C=\frac1{j\omega C}$$

Series and parallel as with resistors. $\lvert Z\rvert$ is the impedance, its angle is $\varphi$, its real part makes the heat.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Series and parallel mixed.

**When does it fail?** Add the complex numbers, not their sizes.

**Do not mix it up with.** Real part: $R$. Imaginary part: coil $+$, capacitor $-$.

**Small example.** $3+4j$ Ω: size?

$5$ Ω.

**30-second question.** $\dfrac1j=$?

<details><summary>Answer</summary>

$-j$.

</details>

</details>

📖 [Lesson 13: The tool for everything](./00-learn.md#l13) · ✏️ [A2](./02-solved-numericals.md#a2) [A13](./02-solved-numericals.md#a13) · 🎓 [JA1](./06-iit-jee.md#ja1) [JA5](./06-iit-jee.md#ja5)

---

<a id="14-not-exactly-at-resonance"></a>
## 14. Not exactly at resonance

![14. Not exactly at resonance](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- same current at $\omega_1$ and $\omega_2$: $\omega_0=\sqrt{\omega_1\omega_2}$
- half power: $\omega=\sqrt{\omega_0^2+\left(\frac R{2L}\right)^2}\pm\dfrac R{2L}$
- $V_C$ is greatest a little **below** $\omega_0$: $\omega^2=\omega_0^2-\dfrac{R^2}{2L^2}$; $V_L$ a little above

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Two frequencies, or the greatest **voltage** of one part.

**When does it fail?** The middle is not $\dfrac{\omega_1+\omega_2}2$.

**Do not mix it up with.** Current: top at $\omega_0$. Capacitor voltage: a little lower.

**Small example.** Same current at $100$ and $400$ Hz?

$f_0=200$ Hz.

**30-second question.** Edges of the band: condition?

<details><summary>Answer</summary>

$\lvert X_L-X_C\rvert=R$.

</details>

</details>

📖 [Lesson 5: Resonance: the right rhythm](./00-learn.md#l5), [Lesson 6: Sharp or broad](./00-learn.md#l6) · ✏️ [M12](./02-solved-numericals.md#m12) [A9](./02-solved-numericals.md#a9) [A12](./02-solved-numericals.md#a12) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA2](./06-iit-jee.md#ja2) [JA6](./06-iit-jee.md#ja6)

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Peak, mean, rms | [B1](./02-solved-numericals.md#b1--mains), [B2](./02-solved-numericals.md#b2--read-the-formula), [B14](./02-solved-numericals.md#b14--mean-value), [P1](./03-practice.md#p1--peak-to-rms), [P2](./03-practice.md#p2--omega), [P13](./03-practice.md#p13--changes-of-direction), [P14](./03-practice.md#p14--meter) | [M10](./02-solved-numericals.md#m10--how-long), [P16](./03-practice.md#p16--at-a-moment), [P17](./03-practice.md#p17--lamp) |  |
| Resistor, coil, capacitor | [B3](./02-solved-numericals.md#b3--bulb), [B4](./02-solved-numericals.md#b4--coil-on-ac), [B5](./02-solved-numericals.md#b5--capacitor-on-ac), [B6](./02-solved-numericals.md#b6--double-frequency), [B15](./02-solved-numericals.md#b15--dc-and-ac), [P3](./03-practice.md#p3--reactance-of-a-coil), [P4](./03-practice.md#p4--reactance-of-a-capacitor), [P5](./03-practice.md#p5--on-dc), [P6](./03-practice.md#p6--who-is-first) | [P25](./03-practice.md#p25--60-hz) |  |
| Series LCR | [B7](./02-solved-numericals.md#b7--series-circuit), [P8](./03-practice.md#p8--impedance) | [M1](./02-solved-numericals.md#m1--two-tests), [M2](./02-solved-numericals.md#m2--r-and-c), [M3](./02-solved-numericals.md#m3--three-voltmeters), [P18](./03-practice.md#p18--lcr), [P19](./03-practice.md#p19--two-voltages) | [A13](./02-solved-numericals.md#a13--turned-by-45-degrees), [A14](./02-solved-numericals.md#a14--coil-with-resistance), [P32](./03-practice.md#p32--against-each-other) |
| Resonance | [B9](./02-solved-numericals.md#b9--resonance), [B10](./02-solved-numericals.md#b10--at-resonance), [P9](./03-practice.md#p9--tuning), [P10](./03-practice.md#p10--smallest-z) | [M12](./02-solved-numericals.md#m12--twice-the-same-current), [P20](./03-practice.md#p20--find-c), [P21](./03-practice.md#p21--power-at-resonance), [P29](./03-practice.md#p29--four-times-c) | [A7](./02-solved-numericals.md#a7--at-resonance), [P31](./03-practice.md#p31--below-resonance), [P38](./03-practice.md#p38--same-current-twice), [P45](./03-practice.md#p45--twice-the-resonance) |
| Sharpness |  | [M6](./02-solved-numericals.md#m6--narrow-band), [P22](./03-practice.md#p22--quality), [P23](./03-practice.md#p23--large-voltage) | [A12](./02-solved-numericals.md#a12--edges-of-the-band), [P43](./03-practice.md#p43--radio) |
| Power | [B8](./02-solved-numericals.md#b8--its-power), [P7](./03-practice.md#p7--power-factor), [P15](./03-practice.md#p15--power) | [M4](./02-solved-numericals.md#m4--lamp-with-a-choke), [M5](./02-solved-numericals.md#m5--off-and-at-resonance), [M11](./02-solved-numericals.md#m11--wattless), [P24](./03-practice.md#p24--equal) | [A5](./02-solved-numericals.md#a5--black-box), [A6](./02-solved-numericals.md#a6--added-capacitor), [P34](./03-practice.md#p34--best-resistor), [P40](./03-practice.md#p40--inside-the-box), [P44](./03-practice.md#p44--heat-in-a-coil) |
| Transformer | [B11](./02-solved-numericals.md#b11--turns), [B12](./02-solved-numericals.md#b12--bell-transformer), [P11](./03-practice.md#p11--up), [P12](./03-practice.md#p12--battery) | [M7](./02-solved-numericals.md#m7--why-high-voltage), [M8](./02-solved-numericals.md#m8--real-transformer), [P26](./03-practice.md#p26--efficiency), [P27](./03-practice.md#p27--ten-times) | [A11](./02-solved-numericals.md#a11--loudspeaker), [P41](./03-practice.md#p41--seen-from-the-primary) |
| LC oscillations | [B13](./02-solved-numericals.md#b13--lc-circuit) | [M14](./02-solved-numericals.md#m14--swinging-charge), [P28](./03-practice.md#p28--greatest-current) | [A8](./02-solved-numericals.md#a8--two-capacitors), [A10](./02-solved-numericals.md#a10--dying-swing), [P33](./03-practice.md#p33--half-and-half), [P42](./03-practice.md#p42--charge-at-sharing) |
| Other wave forms |  | [M9](./02-solved-numericals.md#m9--ac-on-top-of-dc), [M13](./02-solved-numericals.md#m13--other-shapes), [P30](./03-practice.md#p30--dc-and-ac) | [A4](./02-solved-numericals.md#a4--ac-and-dc-on-a-coil), [A15](./02-solved-numericals.md#a15--sum-of-sines), [P37](./03-practice.md#p37--rectified), [P39](./03-practice.md#p39--triangle) |
| Parallel branches |  | [M15](./02-solved-numericals.md#m15--r-and-l-in-parallel) | [A1](./02-solved-numericals.md#a1--three-branches), [A2](./02-solved-numericals.md#a2--two-mixed-branches), [P35](./03-practice.md#p35--parallel-l-and-c) |
| Better power factor |  |  | [A3](./02-solved-numericals.md#a3--help-for-a-motor), [P36](./03-practice.md#p36--make-it-1) |
| Not exactly at resonance |  |  | [A9](./02-solved-numericals.md#a9--largest-capacitor-voltage) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> $V_{rms}=\frac{V_0}{\sqrt2}$. $X_L=\omega L$ (current behind), $X_C=\frac1{\omega C}$ (current ahead). $Z=\sqrt{R^2+(X_L-X_C)^2}$, $\tan\varphi=\frac{X_L-X_C}R$. Resonance $\omega_0=\frac1{\sqrt{LC}}$: $Z=R$, $Q=\frac{\omega_0L}R$, $\Delta\omega=\frac RL$. $P=VI\cos\varphi=I^2R$. $\frac{V_s}{V_p}=\frac{N_s}{N_p}$. LC: $\frac{q^2}{2C}+\frac12Li^2$ constant.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
