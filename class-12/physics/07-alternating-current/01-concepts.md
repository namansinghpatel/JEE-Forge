# Alternating Current — Concepts

> **Class 12 · Physics · Chapter 7** — rms values, coil and capacitor on AC, phasors, the series LCR circuit, resonance, power factor, transformer and LC oscillations
> **Prerequisites:** inductor and L–R circuit (Chapter 6), capacitor (Chapter 2), circuits (Chapter 3), sine curves
> **JEE weightage:** High: one or two questions in every JEE Main paper (rms, impedance, resonance, power factor, transformer). In Advanced: parallel branches, AC with DC, LC oscillations with switches.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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

<a id="1-peak-mean-rms"></a>
## 1. Peak, mean, rms

![1. Peak, mean, rms](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{v=V_0\sin\omega t\qquad V_{rms}=\frac{V_0}{\sqrt2}=0.707V_0}$$

- rms: the direct current that gives the **same heat**
- mean over a full cycle: $0$. Over half a cycle: $\frac2\pi V_0=0.637V_0$
- "$220$ V, $50$ Hz": rms. Peak $311$ V. AC meters show rms

</details>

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

---

<a id="3-phasors"></a>
## 3. Phasors

![3. Phasors](./assets/cards/c3.webp)

🎬 **Moving picture.** The arrow turns, its height draws the sine curve.

![Moving picture: phasor](./assets/anim/phasor.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

An arrow of length $V_0$ turns with $\omega$. Its height is $v$. Voltages at the same moment add like **arrows**, not like numbers.

</details>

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

---

<a id="6-sharpness"></a>
## 6. Sharpness

![6. Sharpness](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{Q=\frac{\omega_0L}R=\frac1R\sqrt{\frac LC}=\frac{\omega_0}{\Delta\omega}\qquad\Delta\omega=\frac RL}$$

At the two ends of $\Delta\omega$ the power is half, the current $\frac{I_{max}}{\sqrt2}$, $\varphi=\pm45°$. At resonance $V_L=V_C=QV$.

</details>

---

<a id="7-power"></a>
## 7. Power

![7. Power](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P=VI\cos\varphi=I^2R\qquad\cos\varphi=\frac RZ}$$

- $\cos\varphi$: **power factor**, $1$ for $R$ only and at resonance, $0$ for coil or capacitor alone
- $I\cos\varphi$ works, $I\sin\varphi$ is the **wattless** current

</details>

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

---

<a id="11-parallel-branches"></a>
## 11. Parallel branches

![11. Parallel branches](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Same voltage. Draw $\vec V$ flat, currents as arrows: $I_R$ along $V$, $I_L$ down, $I_C$ up.
$$I=\sqrt{I_R^2+(I_C-I_L)^2}$$

$L\parallel C$ at resonance: current from the source $0$, impedance greatest. The power in a parallel $R$ is always $\dfrac{V^2}R$.

</details>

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

---

<a id="13-complex-numbers"></a>
## 13. Complex numbers

![13. Complex numbers](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$Z_R=R,\qquad Z_L=j\omega L,\qquad Z_C=\frac1{j\omega C}$$

Series and parallel as with resistors. $\lvert Z\rvert$ is the impedance, its angle is $\varphi$, its real part makes the heat.

</details>

---

<a id="14-not-exactly-at-resonance"></a>
## 14. Not exactly at resonance

![14. Not exactly at resonance](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- same current at $\omega_1$ and $\omega_2$: $\omega_0=\sqrt{\omega_1\omega_2}$
- half power: $\omega=\sqrt{\omega_0^2+\left(\frac R{2L}\right)^2}\pm\dfrac R{2L}$
- $V_C$ is greatest a little **below** $\omega_0$: $\omega^2=\omega_0^2-\dfrac{R^2}{2L^2}$; $V_L$ a little above

</details>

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
