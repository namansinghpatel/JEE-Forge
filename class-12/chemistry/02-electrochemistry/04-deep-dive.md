# Electrochemistry — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every question](#1-a-plan-for-every-question)
2. [Which electrons count?](#2-which-electrons-count)
3. [Why the voltage stays constant for so long](#3-why-the-voltage-stays-consta)
4. [Ions at walking pace](#4-ions-at-walking-pace)
5. [Overpotential](#5-overpotential)
6. [Zinc or tin?](#6-zinc-or-tin)
7. [The lead battery in numbers](#7-the-lead-battery-in-numbers)
8. [Electricity in space](#8-electricity-in-space)
9. [Exam traps checklist](#9-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 1. A plan for every question

![1. A plan for every question](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Asked | First step |
|---|---|
| voltage of a cell | which one is the cathode? then Nernst |
| $K$, $\Delta G^\circ$ | $nE^\circ$ of the whole cell |
| new half reaction | add $nE^\circ$ |
| $K_{sp}$, $K_a$, pH | tiny concentration inside Nernst |
| $\Lambda_m^\circ$ of a weak acid | Kohlrausch with three strong ones |
| mass, volume, time | moles of electrons first |
| products of electrolysis | list ions **and water** at each electrode |

</details>

---

<a id="2-which-electrons-count"></a>
## 2. Which electrons count?

![2. Which electrons count?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$n$ is the number of electrons in the equation **as written**.

$\mathrm{Zn+2Ag^+\to Zn^{2+}+2Ag}$: $n=2$, $Q=\dfrac{[\mathrm{Zn^{2+}}]}{[\mathrm{Ag^+}]^2}$.

Half as large: $\mathrm{\frac12Zn+Ag^+\to\ldots}$: $n=1$, $Q'=\sqrt Q$. $E$ is the same, $\Delta G$ is half.

> [!TIP]
> $E$ does not depend on how you write the equation. $\Delta G$ and $K$ do.

</details>

---

<a id="3-why-the-voltage-stays-consta"></a>
## 3. Why the voltage stays constant for so long

![3. Why the voltage stays constant for so long](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$E=1.10-0.03\log\dfrac{[\mathrm{Zn^{2+}}]}{[\mathrm{Cu^{2+}}]}$

| Used up | $Q$ | $E$ |
|---|---|---|
| $0\%$ | $1$ | $1.100$ |
| $50\%$ | $3$ | $1.086$ |
| $90\%$ | $19$ | $1.062$ |
| $99\%$ | $199$ | $1.031$ |
| $99.99\%$ | $2\times10^4$ | $0.971$ |

Start: both $1$ M. Only when practically all $\mathrm{Cu^{2+}}$ is gone does $E$ break down: $K=10^{37}$.

</details>

---

<a id="4-ions-at-walking-pace"></a>
## 4. Ions at walking pace

![4. Ions at walking pace](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

An ion in water moves only a few thousandths of a millimetre per second at $1$ V/cm. $\mathrm{H^+}$ and $\mathrm{OH^-}$ are faster, because they need not swim: a proton hops onto the next water molecule, and there another one leaves.

| Ion | $\lambda^\circ$ | Reason |
|---|---|---|
| $\mathrm{H^+}$ | $350$ | hands on |
| $\mathrm{OH^-}$ | $199$ | hands on |
| $\mathrm{K^+}$ | $73.5$ | thin water coat |
| $\mathrm{Na^+}$ | $50$ | |
| $\mathrm{Li^+}$ | $39$ | small, so a **thick** water coat |

> [!NOTE]
> The small $\mathrm{Li^+}$ is the slowest alkali ion in water. A favourite question.

</details>

---

<a id="5-overpotential"></a>
## 5. Overpotential

![5. Overpotential](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Water should be oxidised at $1.23$ V (at pH $7$ even at $0.82$ V), chloride only at $1.36$ V. In fact $\mathrm{Cl_2}$ comes out.

**Reason:** oxygen needs four electrons and several steps. This costs an extra $0.4$ to $0.6$ V on graphite or platinum. Chlorine needs hardly any.

- very dilute NaCl: mostly $\mathrm{O_2}$
- hydrogen on mercury: large overpotential, so Na can form as an amalgam

</details>

---

<a id="6-zinc-or-tin"></a>
## 6. Zinc or tin?

![6. Zinc or tin?](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Scratch in the coat:

- **zinc** ($-0.76$) is less noble than iron ($-0.44$): zinc dissolves, iron is the cathode and safe
- **tin** ($-0.14$) is nobler: now **iron** is the anode and rusts faster than without tin

Ships and pipelines carry blocks of Mg or Zn. They are eaten up instead of the steel.

</details>

---

<a id="7-the-lead-battery-in-numbers"></a>
## 7. The lead battery in numbers

![7. The lead battery in numbers](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- density of the acid: $1.28$ g/mL full, $1.12$ empty
- $2$ mol electrons use $2$ mol $\mathrm{H_2SO_4}$ and make $2$ mol water
- $12$ V: six cells in series
- $1$ Ah $=3600$ C

</details>

---

<a id="8-electricity-in-space"></a>
## 8. Electricity in space

![8. Electricity in space](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Apollo and the Space Shuttle** had hydrogen fuel cells: electricity **and** drinking water for the crew. The accident of Apollo 13 began with an oxygen tank of these fuel cells.

**Oxygen on the space station** comes from electrolysis of water: $1$ kg oxygen per person and day needs about $140$ A all day long.

**Oxygen on Mars:** the device MOXIE split $\mathrm{CO_2}$ of the Martian air at $800$ °C: cathode $\mathrm{2CO_2+4e^-\to2CO+2O^{2-}}$, anode $\mathrm{2O^{2-}\to O_2+4e^-}$.

**Satellites** in low orbits live on lithium batteries, charged by the Sun $15$ times a day. Lithium: lowest potential and lightest metal.

</details>

---

<a id="9-exam-traps-checklist"></a>
## 9. Exam traps checklist

![9. Exam traps checklist](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Reduction potentials only: cathode **minus** anode.
- [ ] $E^\circ$ is never multiplied.
- [ ] $Q$: solids are $1$, powers as in the equation.
- [ ] Empty battery: $E=0$, not $E^\circ$.
- [ ] $\kappa$ falls, $\Lambda_m$ rises on dilution.
- [ ] $\Lambda_m$: cm or m? Factor $10^4$.
- [ ] Anode is $+$ in electrolysis.
- [ ] $\mathrm{Cl_2}$ from salt water, not $\mathrm{O_2}$.
- [ ] Half reactions: $nE^\circ$ add.
- [ ] $\mathrm{Li^+}$ is slow in water.

</details>

---

