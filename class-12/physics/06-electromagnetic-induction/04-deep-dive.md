# Electromagnetic Induction — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Two reasons, one law](#1-two-reasons-one-law)
2. [A plan for every question](#2-a-plan-for-every-question)
3. [Rod as a battery](#3-rod-as-a-battery)
4. [Mechanics and electricity](#4-mechanics-and-electricity)
5. [Does the magnetic force do work now?](#5-does-the-magnetic-force-do-w)
6. [How strong is a magnetic store?](#6-how-strong-is-a-magnetic-sto)
7. [Around us](#7-around-us)
8. [Exam traps checklist](#8-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-two-reasons-one-law"></a>
## 1. Two reasons, one law

![1. Two reasons, one law](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**The rod moves:** the magnetic force $q\vec v\times\vec B$ pushes the charges along the rod.

**The field changes, nothing moves:** no magnetic force on charges at rest. An **electric** field in rings pushes them.

Both give exactly $-\frac{d\Phi}{dt}$. This strange fact led Einstein to the theory of relativity (first lines of his paper of 1905).

</details>

---

<a id="2-a-plan-for-every-question"></a>
## 2. A plan for every question

![2. A plan for every question](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| You see | Do |
|---|---|
| $\Phi(t)$ or $B(t)$ given | derivative |
| straight wire moves | $Blv$, then replace it by a battery |
| loop enters or leaves a field | only the side inside counts |
| something turns | $\frac12B\omega l^2$ |
| "charge flows" | $\frac{N\Delta\Phi}R$ |
| rod with a load | force $BIl$, then Newton |
| switch just closed, long closed | open; wire |
| two coils | flux of the easy one through the other |

</details>

---

<a id="3-rod-as-a-battery"></a>
## 3. Rod as a battery

![3. Rod as a battery](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Replace the moving rod by a battery with $\mathcal E=Blv$ and the inner resistance of the rod. **Inside** the battery the current runs from $-$ to $+$. Then it is Chapter 3.

Rod to the right, $B$ into the page: the upper end is $+$.

</details>

---

<a id="4-mechanics-and-electricity"></a>
## 4. Mechanics and electricity

![4. Mechanics and electricity](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Mechanics | Electricity |
|---|---|
| mass $m$ | $L$ |
| speed $v$ | $I$ |
| force $F=m\frac{dv}{dt}$ | $V=L\frac{dI}{dt}$ |
| $\frac12mv^2$ | $\frac12LI^2$ |
| momentum $mv$ | flux $LI$ |
| friction | $R$ |

An inductor is inertia for the current.

</details>

---

<a id="5-does-the-magnetic-force-do-w"></a>
## 5. Does the magnetic force do work now?

![5. Does the magnetic force do work now?](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The total force on a charge in the rod is at right angles to its total velocity: no work. But its part along the rod drives the current (positive work), its part against the motion brakes the rod (negative work). Together zero. The **hand** delivers.

</details>

---

<a id="6-how-strong-is-a-magnetic-sto"></a>
## 6. How strong is a magnetic store?

![6. How strong is a magnetic store?](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Field | Energy in $1$ litre |
|---|---|
| $1$ T | $400$ J |
| $3\times10^6$ V/m (air breaks down) | $0.04$ J |

That is why motors use magnetic and not electric fields.

</details>

---

<a id="7-around-us"></a>
## 7. Around us

![7. Around us](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Induction stove:** $20$ to $100$ kHz field, eddy currents in the pot, the plate itself stays nearly cold.

**Card and phone:** a coil in the reader feeds a coil in the card.

**Spark in a car:** the current in a coil is cut off, $\frac{dI}{dt}$ is huge, $20{,}000$ V.

**Metal detector and traffic loop:** metal changes the inductance of a coil in the ground.

**Drop tower:** copper fins fall between magnets. Works without power, never fails, but holds nothing at rest.

</details>

---

<a id="8-exam-traps-checklist"></a>
## 8. Exam traps checklist

![8. Exam traps checklist](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $\theta$ from the normal.
- [ ] Against the **change**, not against the flux.
- [ ] Loop completely inside a uniform field: no emf when it moves.
- [ ] $N$ turns: $N\Phi$.
- [ ] Turned by $180°$: $\Delta\Phi=2BA$.
- [ ] Turning rod: $\frac12$.
- [ ] Inductor after a long time: wire, but with energy.
- [ ] Two coils: sign of $M$ from the direction of winding.
- [ ] Rod with a resistance of its own: add it to $R$.

</details>

---

