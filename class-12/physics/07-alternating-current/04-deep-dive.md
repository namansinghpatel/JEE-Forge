# Alternating Current — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Why does the coil current come late?](#1-why-does-the-coil-current-co)
2. [A plan for every question](#2-a-plan-for-every-question)
3. [The swing and the circuit](#3-the-swing-and-the-circuit)
4. [How can VL be larger than the source?](#4-how-can-vl-be-larger-than-th)
5. [One line of 15 ohm](#5-one-line-of-15-ohm)
6. [Around us](#6-around-us)
7. [Exam traps checklist](#7-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-why-does-the-coil-current-co"></a>
## 1. Why does the coil current come late?

![1. Why does the coil current come late?](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$v=L\frac{di}{dt}$: the voltage tells how fast the current **grows**, not how large it is. While $v$ is positive, $i$ keeps growing; it is greatest when $v$ goes through zero. In the capacitor $i=C\frac{dv}{dt}$: the current is greatest while the voltage changes fastest, at $v=0$.

</details>

---

<a id="2-a-plan-for-every-question"></a>
## 2. A plan for every question

![2. A plan for every question](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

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

</details>

---

<a id="3-the-swing-and-the-circuit"></a>
## 3. The swing and the circuit

![3. The swing and the circuit](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Swinging mass | LC circuit |
|---|---|
| $x$ | $q$ |
| $v$ | $i$ |
| $m$ | $L$ |
| $k$ | $\frac1C$ |
| friction $b$ | $R$ |
| $\omega_0=\sqrt{\frac km}$ | $\omega_0=\frac1{\sqrt{LC}}$ |

Pushing a swing at its own rhythm is resonance.

</details>

---

<a id="4-how-can-vl-be-larger-than-th"></a>
## 4. How can VL be larger than the source?

![4. How can VL be larger than the source?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

At resonance $V_L$ and $V_C$ are opposite at every moment. The source feels only $R$. Between coil and capacitor a large energy swings to and fro; the source only replaces what $R$ takes. With $Q=25$ and $230$ V: nearly $6000$ V at the capacitor. Dangerous!

</details>

---

<a id="5-one-line-of-15-ohm"></a>
## 5. One line of 15 ohm

![5. One line of 15 ohm](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A plant sends $800$ kW:

| Voltage | Current | Loss in the line |
|---|---|---|
| $4000$ V | $200$ A | $600$ kW |
| $40{,}000$ V | $20$ A | $6$ kW |

Ten times the voltage: a hundredth of the loss.

</details>

---

<a id="6-around-us"></a>
## 6. Around us

![6. Around us](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Radio:** turning the knob changes $C$. Only the station with $f=f_0$ gives a large current. Large $Q$: sharp choice.

**Power factor in factories:** motors need wattless current. The company wants extra money for it, so rows of capacitors stand beside the motors.

**Why 50 Hz?** Lower: lamps flicker, transformers become heavy. Higher: more loss in cores and lines. Trains in some countries use $16.7$ Hz, planes $400$ Hz (light transformers).

**Fan regulator:** the old one had resistors and got hot, the new one uses capacitors or electronics.

</details>

---

<a id="7-exam-traps-checklist"></a>
## 7. Exam traps checklist

![7. Exam traps checklist](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] rms or peak?
- [ ] Never add $V_R+V_L+V_C$ as numbers.
- [ ] $X_C$ falls with $f$.
- [ ] Power only in $R$.
- [ ] Heat with the **rms** current, not with the mean.
- [ ] Transformer: no DC. Frequency stays.
- [ ] $\varphi$ sign: coil positive, capacitor negative.
- [ ] $\Delta\omega=\frac RL$, but $\Delta f=\frac R{2\pi L}$.
- [ ] A real coil has $R$ and $L$ in series.

</details>

---

