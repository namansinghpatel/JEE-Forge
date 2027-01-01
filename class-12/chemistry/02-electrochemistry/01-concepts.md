# Electrochemistry — Concepts

> **Class 12 · Chemistry · Chapter 2** — cells, electrode potential, Nernst equation, conductivity, Kohlrausch's law, electrolysis, batteries, corrosion
> **Prerequisites:** redox reactions and oxidation numbers (Class 11, Ch 7), $\Delta G$ and equilibrium (Class 11, Ch 5 and 6), degree of ionisation (Ionic Equilibrium)
> **JEE weightage:** Very high: one or two questions in every JEE Main paper (Nernst, $\Delta G^\circ=-nFE^\circ$, $\Lambda_m$, Faraday). In Advanced: concentration cells, $K_{sp}$ and $K_a$ from cells, $E^\circ$ by adding $\Delta G^\circ$.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Galvanic cell](#1-galvanic-cell)
2. [Electrode potential](#2-electrode-potential)
3. [Will it run?](#3-will-it-run)
4. [Nernst equation](#4-nernst-equation)
5. [Cell, energy, equilibrium](#5-cell-energy-equilibrium)
6. [Conductivity](#6-conductivity)
7. [Strong and weak electrolytes](#7-strong-and-weak-electrolytes)
8. [Kohlrausch's law](#8-kohlrausch-s-law)
9. [Electrolysis: Faraday](#9-electrolysis-faraday)
10. [Who comes first at the electrode?](#10-who-comes-first-at-the-elect)
11. [Batteries and fuel cells](#11-batteries-and-fuel-cells)
12. [Corrosion](#12-corrosion)

**Advanced (JEE Main & Advanced depth):**

13. [Concentration cells](#13-concentration-cells)
14. [Electrode with a badly soluble salt](#14-electrode-with-a-badly-solub)
15. [Adding half reactions](#15-adding-half-reactions)
16. [Temperature and the cell](#16-temperature-and-the-cell)
17. [Titration with a conductivity meter](#17-titration-with-a-conductivit)
18. [🔭 Go deeper: which problem trains which idea](#18-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Electrochemistry concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| cell in the form A || B | left: oxidation (anode), right: reduction (cathode) | [1](#1-galvanic-cell) |
| table of $E^\circ$, "strongest reducer" | lowest $E^\circ$ gives electrons best | [2](#2-electrode-potential) |
| "can it oxidise", "does it run" | $E^\circ_{cathode}-E^\circ_{anode}\gt0$ | [3](#3-will-it-run) |
| concentrations or pH given | Nernst: $E=E^\circ-\frac{0.0591}n\log Q$ | [4](#4-nernst-equation) |
| $\Delta G$, $K$ from a voltage | $\Delta G^\circ=-nFE^\circ$, $\log K=\frac{nE^\circ}{0.0591}$ | [5](#5-cell-energy-equilibrium) |
| resistance, cell constant | $\kappa=\frac{G^*}R$, $\Lambda_m=\frac{1000\kappa}C$ | [6](#6-conductivity) |
| $\Lambda_m$ at several $C$ | strong: line against $\sqrt C$; weak: $\alpha=\frac{\Lambda_m}{\Lambda^\circ}$ | [7](#7-strong-and-weak-electrolytes) |
| $\Lambda^\circ$ of a weak one from strong ones | add and subtract the ions | [8](#8-kohlrausch-s-law) |
| ampere and minutes, "how much is deposited" | mol electrons $=\frac{It}{96500}$ | [9](#9-electrolysis-faraday) |
| "what forms at the electrode" | compare the ions with water | [10](#10-who-comes-first-at-the-elect) |
| battery, fuel cell | write both half reactions | [11](#11-batteries-and-fuel-cells) |
| rust | little oxygen: anode | [12](#12-corrosion) |
| same metal on both sides | $E^\circ=0$, only the concentrations | [13](#13-concentration-cells) |
| $K_{sp}$ or a complex from a cell | tiny free ion concentration | [14](#14-electrode-with-a-badly-solub) |
| two steps to one, $E^\circ$ of the third | add $nE^\circ$, not $E^\circ$ | [15](#15-adding-half-reactions) |
| $\frac{dE}{dT}$, $\Delta S$ | $\Delta S=nF\frac{dE}{dT}$ | [16](#16-temperature-and-the-cell) |
| titration with conductivity | which ion is replaced by which? | [17](#17-titration-with-a-conductivit) |

</details>

---

<a id="1-galvanic-cell"></a>
## 1. Galvanic cell

![1. Galvanic cell](./assets/cards/c1.webp)

🎬 **Moving picture.** Electrons run through the wire. Zinc gets thinner, copper thicker, and ions in the bridge keep both sides neutral.

![Moving picture: daniell](./assets/anim/daniell.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A reaction that runs by itself, but the electrons must take the way through the wire.

| | Anode | Cathode |
|---|---|---|
| happens | oxidation | reduction |
| sign (galvanic) | $-$ | $+$ |
| Daniell cell | $\mathrm{Zn\to Zn^{2+}+2e^-}$ | $\mathrm{Cu^{2+}+2e^-\to Cu}$ |

- electrons: anode to cathode through the wire. Current: the other way
- **salt bridge** (KCl, $\mathrm{KNO_3}$ in agar): anions move to the anode, cations to the cathode. It keeps both sides neutral

**Notation:** $\mathrm{Zn\thinspace |\thinspace Zn^{2+}(1\thinspace M)\thinspace ||\thinspace Cu^{2+}(1\thinspace M)\thinspace |\thinspace Cu}$: anode left, cathode right.

> [!TIP]
> **An Ox, Red Cat**: anode oxidation, reduction cathode. True in every cell, also in electrolysis.

> [!WARNING]
> No KCl bridge if $\mathrm{Ag^+}$ or $\mathrm{Pb^{2+}}$ is there: a solid would fall out.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Names and directions in a cell.

**When does it fail?** The anode of a galvanic cell is the **minus** pole.

**Do not mix it up with.** Electrons: outside, anode to cathode. Ions: inside.

**Small example.** Zn || Cu: who dissolves?

Zn.

**30-second question.** What does the salt bridge do?

<details><summary>Answer</summary>

Keeps both sides neutral.

</details>

</details>

📖 [Lesson 1: A reaction with a wire](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) · 🎓 [JM3](./06-iit-jee.md#jm3)

---

<a id="2-electrode-potential"></a>
## 2. Electrode potential

![2. Electrode potential](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Measured against the **standard hydrogen electrode**: Pt, $\mathrm{H_2}$ ($1$ bar), $\mathrm{H^+}$ ($1$ M): $E^\circ=0$.

$$\boxed{E^\circ_{cell}=E^\circ_{cathode}-E^\circ_{anode}}$$

| Couple | $E^\circ$ in V | Couple | $E^\circ$ in V |
|---|---|---|---|
| $\mathrm{Li^+/Li}$ | $-3.05$ | $\mathrm{Cu^{2+}/Cu}$ | $+0.34$ |
| $\mathrm{Mg^{2+}/Mg}$ | $-2.36$ | $\mathrm{I_2/I^-}$ | $+0.54$ |
| $\mathrm{Al^{3+}/Al}$ | $-1.66$ | $\mathrm{Fe^{3+}/Fe^{2+}}$ | $+0.77$ |
| $\mathrm{Zn^{2+}/Zn}$ | $-0.76$ | $\mathrm{Ag^+/Ag}$ | $+0.80$ |
| $\mathrm{Fe^{2+}/Fe}$ | $-0.44$ | $\mathrm{Cl_2/Cl^-}$ | $+1.36$ |
| $\mathrm{H^+/H_2}$ | $0$ | $\mathrm{F_2/F^-}$ | $+2.87$ |

- high $E^\circ$: likes electrons, **oxidising** agent ($\mathrm{F_2}$ strongest)
- low $E^\circ$: gives electrons, **reducing** agent (Li strongest in water)

> [!WARNING]
> Never multiply $E^\circ$ when you multiply the equation. $E^\circ$ is energy **per charge**.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- A list of potentials.

**When does it fail?** Sort **with** the sign.

**Do not mix it up with.** Low $E^\circ$: strong reducer. High: strong oxidiser.

**Small example.** $-2.37$ and $0.34$: reducer?

The one with $-2.37$ (Mg).

**30-second question.** Which electrode is zero?

<details><summary>Answer</summary>

Hydrogen, $1$ bar, $1$ M.

</details>

</details>

📖 [Lesson 2: The ladder of potentials](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) [M1](./02-solved-numericals.md#m1) · 🎓 [JA4](./06-iit-jee.md#ja4)

---

<a id="3-will-it-run"></a>
## 3. Will it run?

![3. Will it run?](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$E_{cell}\gt0$: runs by itself. Take the two half reactions: the one with the **higher** $E^\circ$ is the reduction.

- a metal pushes out every metal with a higher $E^\circ$: Zn gets Cu out of $\mathrm{Cu^{2+}}$
- metals with $E^\circ\lt0$ give $\mathrm{H_2}$ with acid; Cu, Ag, Au do not
- $\mathrm{Fe^{3+}}$ ($0.77$) oxidises $\mathrm{I^-}$ ($0.54$), but not $\mathrm{Br^-}$ ($1.09$)

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- "Is it possible".

**When does it fail?** Do not turn the sign of a table value: subtract.

**Do not mix it up with.** The oxidiser must stand **higher** than what it attacks.

**Small example.** Cu in $\mathrm{Ag^+}$?

Yes: $0.80-0.34\gt0$.

**30-second question.** Cu in $\mathrm{H^+}$?

<details><summary>Answer</summary>

No.

</details>

</details>

📖 [Lesson 2: The ladder of potentials](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) [B3](./02-solved-numericals.md#b3) [A3](./02-solved-numericals.md#a3) · 🎓 [JA4](./06-iit-jee.md#ja4)

---

<a id="4-nernst-equation"></a>
## 4. Nernst equation

![4. Nernst equation](./assets/cards/c4.webp)

🎬 **Moving picture.** The cell runs down. The concentrations change, the voltage stays long nearly the same and then falls to zero.

![Moving picture: nernst](./assets/anim/nernst.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{E=E^\circ-\frac{0.0591}n\log Q}$$

$$E(\mathrm{M^{n+}/M})=E^\circ+\frac{0.0591}n\log[\mathrm{M^{n+}}]$$

- $Q$: products over reactants, solids and liquids $=1$, gases in bar
- cell: $n$ = electrons in the **whole** balanced equation

**Hydrogen electrode:** $E=-0.0591\cdot\mathrm{pH}$ (at $1$ bar). So a cell measures pH.

> [!TIP]
> Ten times more $\mathrm{Cu^{2+}}$: plus $0.03$ V. Small steps, because of the logarithm.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Not everything is $1$ M.

**When does it fail?** $n$ is the number of electrons, powers belong into $Q$.

**Do not mix it up with.** Solids do not appear in $Q$.

**Small example.** $n=1$, $Q=10$?

$E^\circ-0.059$ V.

**30-second question.** Hydrogen electrode, pH $7$?

<details><summary>Answer</summary>

$-0.41$ V.

</details>

</details>

📖 [Lesson 3: Nernst: concentrations count](./00-learn.md#l3) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [M2](./02-solved-numericals.md#m2) [M3](./02-solved-numericals.md#m3) [A1](./02-solved-numericals.md#a1) [A2](./02-solved-numericals.md#a2) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3) [JM4](./06-iit-jee.md#jm4)

---

<a id="5-cell-energy-equilibrium"></a>
## 5. Cell, energy, equilibrium

![5. Cell, energy, equilibrium](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\Delta G=-nFE\qquad\Delta G^\circ=-nFE^\circ=-RT\ln K\qquad\log K=\frac{nE^\circ}{0.0591}}$$

| $E$ | $\Delta G$ | Cell |
|---|---|---|
| $>0$ | $\lt0$ | delivers current |
| $0$ | $0$ | equilibrium, **empty**: $Q=K$ |
| $\lt0$ | $>0$ | needs a source |

> [!WARNING]
> Empty means $E=0$, not $E^\circ=0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Energy or equilibrium from a voltage.

**When does it fail?** $E^\circ$ does not double when the equation is doubled.

**Do not mix it up with.** At equilibrium $E=0$, not $E^\circ=0$.

**Small example.** $n=2$, $E^\circ=0.0591$ V?

$K=100$.

**30-second question.** $E^\circ\gt0$: sign of $\Delta G^\circ$?

<details><summary>Answer</summary>

Minus.

</details>

</details>

📖 [Lesson 4: Voltage, energy, equilibrium](./00-learn.md#l4) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [M4](./02-solved-numericals.md#m4) [M11](./02-solved-numericals.md#m11) [A6](./02-solved-numericals.md#a6) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM6](./06-iit-jee.md#jm6) [JA3](./06-iit-jee.md#ja3)

---

<a id="6-conductivity"></a>
## 6. Conductivity

![6. Conductivity](./assets/cards/c6.webp)

🎬 **Moving picture.** Water is added. There are fewer ions in each cubic centimetre, but the ions of one mole get more freedom.

![Moving picture: dilute](./assets/anim/dilute.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\kappa=\frac1R\cdot\frac lA=G\cdot G^*\qquad\Lambda_m=\frac{1000\thinspace \kappa}C}$$

- $R$ resistance, $G=\frac1R$ conductance (siemens S), $G^*=\frac lA$ **cell constant**
- $G^*$ from a KCl solution with known $\kappa$
- measured with **alternating** current, so that nothing is decomposed

| Diluting | |
|---|---|
| $\kappa$ | falls: fewer ions per $\mathrm{cm^3}$ |
| $\Lambda_m$ | rises: ions of one mole are freer (weak ones: more of them) |

SI: $\Lambda_m=\dfrac{\kappa}{1000\thinspace C}$ with $\kappa$ in S/m, result in $\mathrm{S\thinspace m^2\thinspace mol^{-1}}$. $1\ \mathrm{S\thinspace m^2}=10^4\ \mathrm{S\thinspace cm^2}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- A resistance in a solution.

**When does it fail?** $\kappa$ falls on dilution, $\Lambda_m$ **rises**.

**Do not mix it up with.** $G^*=\dfrac lA$ belongs to the cell, not to the solution.

**Small example.** $G^*=1$, $R=200$ Ω?

$\kappa=0.005$ S/cm.

**30-second question.** Two salts mixed?

<details><summary>Answer</summary>

The $\kappa$ add.

</details>

</details>

📖 [Lesson 5: How well does water conduct?](./00-learn.md#l5) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [M5](./02-solved-numericals.md#m5) [A8](./02-solved-numericals.md#a8) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM9](./06-iit-jee.md#jm9) [JA1](./06-iit-jee.md#ja1)

---

<a id="7-strong-and-weak-electrolytes"></a>
## 7. Strong and weak electrolytes

![7. Strong and weak electrolytes](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **strong:** $\Lambda_m=\Lambda_m^\circ-A\sqrt C$: straight line, read off $\Lambda_m^\circ$ at $C=0$
- **weak:** very steep near $0$: $\Lambda_m^\circ$ cannot be read off. Kohlrausch helps

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- $\Lambda_m$ changes with $C$.

**When does it fail?** The line with $\sqrt C$ is only for **strong** ones.

**Do not mix it up with.** Weak: $K_a=\dfrac{C\alpha^2}{1-\alpha}$.

**Small example.** $\Lambda_m=20$, $\Lambda^\circ=400$?

$\alpha=0.05$.

**30-second question.** $C$ $100$ times smaller, weak: $\alpha$?

<details><summary>Answer</summary>

About $10$ times larger.

</details>

</details>

📖 [Lesson 5: How well does water conduct?](./00-learn.md#l5), [Lesson 7: A conductivity meter as a detective](./00-learn.md#l7) · ✏️ [B11](./02-solved-numericals.md#b11) [M6](./02-solved-numericals.md#m6) [A9](./02-solved-numericals.md#a9) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM9](./06-iit-jee.md#jm9) [JA1](./06-iit-jee.md#ja1)

---

<a id="8-kohlrausch-s-law"></a>
## 8. Kohlrausch's law

![8. Kohlrausch's law](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

At infinite dilution each ion moves on its own:
$$\boxed{\Lambda_m^\circ=\nu_+\lambda_+^\circ+\nu_-\lambda_-^\circ}$$

$$\Lambda^\circ(\mathrm{CH_3COOH})=\Lambda^\circ(\mathrm{CH_3COONa})+\Lambda^\circ(\mathrm{HCl})-\Lambda^\circ(\mathrm{NaCl})$$

$$\boxed{\alpha=\frac{\Lambda_m}{\Lambda_m^\circ}\qquad K_a=\frac{C\alpha^2}{1-\alpha}}$$

$\mathrm{H^+}$ ($350$) and $\mathrm{OH^-}$ ($199$) are by far the fastest: the charge is handed on from one water molecule to the next.

**Badly soluble salt:** $s=\dfrac{1000\thinspace \kappa}{\Lambda_m^\circ}$ (take away $\kappa$ of water), then $K_{sp}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- $\Lambda^\circ$ cannot be measured directly.

**When does it fail?** Look that every extra ion drops out.

**Do not mix it up with.** $2$ HCl give $2$ times $426$.

**Small example.** $\Lambda^\circ$ of NaCl from ions $50$ and $76$?

$126$.

**30-second question.** Why only at infinite dilution?

<details><summary>Answer</summary>

Then the ions do not disturb each other.

</details>

</details>

📖 [Lesson 6: Adding ions: Kohlrausch](./00-learn.md#l6) · ✏️ [B10](./02-solved-numericals.md#b10) [M7](./02-solved-numericals.md#m7) [A4](./02-solved-numericals.md#a4) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA5](./06-iit-jee.md#ja5) [JA7](./06-iit-jee.md#ja7)

---

<a id="9-electrolysis-faraday"></a>
## 9. Electrolysis: Faraday

![9. Electrolysis: Faraday](./assets/cards/c9.webp)

🎬 **Moving picture.** Charge flows. Two electrons are needed for each copper atom on the cathode.

![Moving picture: plating](./assets/anim/plating.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A source forces the reaction. Anode $+$, cathode $-$.

$$\boxed{n_e=\frac{It}F\qquad w=\frac{M}{nF}\thinspace It}$$

- $1$ F $=96500$ C $=1$ mol electrons
- cells in series: the same charge. Masses as the **equivalent masses** $\frac Mn$
- $1$ F gives: $108$ g Ag, $31.75$ g Cu, $9$ g Al, $11.2$ L $\mathrm{H_2}$, $5.6$ L $\mathrm{O_2}$ (STP, $22.4$ L)

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Current and time.

**When does it fail?** Same **charge** in series, not the same mass.

**Do not mix it up with.** Mol of metal = mol electrons ÷ charge of the ion.

**Small example.** $96500$ C, $\mathrm{Cu^{2+}}$?

$0.5$ mol.

**30-second question.** $80\%$ efficiency?

<details><summary>Answer</summary>

Only $0.8$ of the charge counts.

</details>

</details>

📖 [Lesson 8: Counting electrons: Faraday](./00-learn.md#l8) · ✏️ [B12](./02-solved-numericals.md#b12) [B13](./02-solved-numericals.md#b13) [M8](./02-solved-numericals.md#m8) [M9](./02-solved-numericals.md#m9) [M10](./02-solved-numericals.md#m10) [A5](./02-solved-numericals.md#a5) [A15](./02-solved-numericals.md#a15) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8)

---

<a id="10-who-comes-first-at-the-elect"></a>
## 10. Who comes first at the electrode?

![10. Who comes first at the electrode?](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

In water also $\mathrm{H_2O}$ can react.

| Solution (inert electrodes) | Cathode | Anode |
|---|---|---|
| molten NaCl | Na | $\mathrm{Cl_2}$ |
| NaCl in water | $\mathrm{H_2}$ (NaOH stays) | $\mathrm{Cl_2}$ |
| $\mathrm{CuSO_4}$ | Cu | $\mathrm{O_2}$ ($\mathrm{H_2SO_4}$ stays) |
| $\mathrm{AgNO_3}$ | Ag | $\mathrm{O_2}$ |
| $\mathrm{Na_2SO_4}$, dilute $\mathrm{H_2SO_4}$ | $\mathrm{H_2}$ | $\mathrm{O_2}$ |
| concentrated $\mathrm{H_2SO_4}$ | $\mathrm{H_2}$ | $\mathrm{S_2O_8^{2-}}$ |

- **cathode:** the highest reduction potential wins. $\mathrm{Na^+,K^+,Ca^{2+},Mg^{2+},Al^{3+}}$ never from water
- **anode:** $\mathrm{Cl_2}$ comes before $\mathrm{O_2}$, although $1.36\gt1.23$: oxygen needs an extra push (**overpotential**)
- anode made of Cu in $\mathrm{CuSO_4}$: the anode **dissolves**, the solution stays the same (refining)

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Electrolysis in water.

**When does it fail?** Na never forms from its solution.

**Do not mix it up with.** Cathode: highest $E$ first. Anode: lowest first (Cl⁻ wins because of overvoltage).

**Small example.** $\mathrm{Na_2SO_4}$ solution?

$\mathrm{H_2}$ and $\mathrm{O_2}$.

**30-second question.** Molten NaCl?

<details><summary>Answer</summary>

Na and $\mathrm{Cl_2}$.

</details>

</details>

📖 [Lesson 9: Who comes first at the electrode?](./00-learn.md#l9) · ✏️ [B14](./02-solved-numericals.md#b14) [M10](./02-solved-numericals.md#m10) [A7](./02-solved-numericals.md#a7) · 🎓 [JM8](./06-iit-jee.md#jm8)

---

<a id="11-batteries-and-fuel-cells"></a>
## 11. Batteries and fuel cells

![11. Batteries and fuel cells](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Cell | Anode | Cathode | Voltage |
|---|---|---|---|
| dry cell | Zn | $\mathrm{MnO_2}$, C | $1.5$ V, falls |
| mercury cell | Zn(Hg) | HgO | $1.35$ V, **constant** (no ions in the equation) |
| lead battery | Pb | $\mathrm{PbO_2}$ | $2$ V each |
| nickel–cadmium | Cd | $\mathrm{NiO(OH)}$ | $1.2$ V |
| fuel cell | $\mathrm{H_2}$ | $\mathrm{O_2}$ | $1.23$ V |

**Lead battery**, discharge: $\mathrm{Pb+PbO_2+2H_2SO_4\to2PbSO_4+2H_2O}$. The acid is used up, its density falls. Charging: the reverse.

**Fuel cell:** efficiency $\eta=\dfrac{\Delta G}{\Delta H}$, about $70\%$ in practice, product water.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Batteries.

**When does it fail?** A fuel cell stores nothing: it is fed.

**Do not mix it up with.** Primary: once. Secondary: can be charged.

**Small example.** Lead battery: acid at the end?

Thinner.

**30-second question.** Mercury cell: why constant voltage?

<details><summary>Answer</summary>

No ion in the total equation.

</details>

</details>

📖 [Lesson 10: Batteries: reactions in a box](./00-learn.md#l10) · ✏️ [B15](./02-solved-numericals.md#b15) [M11](./02-solved-numericals.md#m11) [A15](./02-solved-numericals.md#a15) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA8](./06-iit-jee.md#ja8) [JA9](./06-iit-jee.md#ja9)

---

<a id="12-corrosion"></a>
## 12. Corrosion

![12. Corrosion](./assets/cards/c12.webp)

🎬 **Moving picture.** A drop of water on iron. Iron dissolves in the middle, oxygen takes the electrons at the edge.

![Moving picture: rust](./assets/anim/rust.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Rust is a small galvanic cell on the iron.

- anode: $\mathrm{Fe\to Fe^{2+}+2e^-}$
- cathode: $\mathrm{O_2+4H^++4e^-\to2H_2O}$
- then $\mathrm{Fe^{2+}}$ is oxidised by air to $\mathrm{Fe_2O_3\cdot xH_2O}$

Needs water **and** oxygen; salt and acid make it faster.

**Protection:** paint, oil; zinc (**sacrificial anode**, protects even when scratched); tin only as long as it is whole.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Iron, water, oxygen.

**When does it fail?** Copper does **not** protect iron.

**Do not mix it up with.** Zinc sacrifices itself, even when scratched.

**Small example.** Who is reduced?

$\mathrm{O_2}$.

**30-second question.** Why is salt bad?

<details><summary>Answer</summary>

The solution conducts better.

</details>

</details>

📖 [Lesson 11: Rust, and how to stop it](./00-learn.md#l11) · ✏️ [A10](./02-solved-numericals.md#a10)

---

<a id="13-concentration-cells"></a>
## 13. Concentration cells

![13. Concentration cells](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The same electrode twice, only different concentrations: $E^\circ=0$.
$$\boxed{E=\frac{0.0591}n\log\frac{C_{cathode}}{C_{anode}}}$$

The cell wants to make both equal: the **dilute** side is the anode.

**Hydrogen electrodes:** $E=0.0591\thinspace (\mathrm{pH_{anode}-pH_{cathode}})$ at equal pressure. With gases: high pressure of $\mathrm{H_2}$ is the anode.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Same electrodes, different concentrations.

**When does it fail?** $E^\circ=0$, but $E\ne0$.

**Do not mix it up with.** The dilute side is the anode: it gets more ions.

**Small example.** $n=1$, ratio $10$?

$0.059$ V.

**30-second question.** End?

<details><summary>Answer</summary>

Equal concentrations.

</details>

</details>

📖 [Lesson 12: The same metal twice: concentration cells](./00-learn.md#l12) · ✏️ [M12](./02-solved-numericals.md#m12) [A2](./02-solved-numericals.md#a2) [A11](./02-solved-numericals.md#a11) · 🎓 [JM2](./06-iit-jee.md#jm2)

---

<a id="14-electrode-with-a-badly-solub"></a>
## 14. Electrode with a badly soluble salt

![14. Electrode with a badly soluble salt](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\mathrm{AgCl+e^-\to Ag+Cl^-}$ is only $\mathrm{Ag^++e^-\to Ag}$ with a very small $[\mathrm{Ag^+}]=\frac{K_{sp}}{[\mathrm{Cl^-}]}$:
$$\boxed{E^\circ(\mathrm{AgCl/Ag})=E^\circ(\mathrm{Ag^+/Ag})+0.0591\log K_{sp}}$$

$0.80+0.0591\cdot(-9.74)=0.22$ V. The same with complexes: $\log K_{sp}$ is replaced by $-\log K_f$.

> [!TIP]
> Binding an ion always **lowers** the potential of its metal.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- A salt or complex takes the free ions away.

**When does it fail?** The free ion is not the concentration on the label.

**Do not mix it up with.** The potential falls.

**Small example.** $\mathrm{Ag^+}$ $10^{-10}$ M: how much lower?

$0.59$ V.

**30-second question.** Formula?

<details><summary>Answer</summary>

$E^\circ(\text{salt})=E^\circ+0.0591\log K_{sp}$ ($n=1$).

</details>

</details>

📖 [Lesson 12: The same metal twice: concentration cells](./00-learn.md#l12) · ✏️ [M13](./02-solved-numericals.md#m13) [A11](./02-solved-numericals.md#a11) · 🎓 [JM2](./06-iit-jee.md#jm2)

---

<a id="15-adding-half-reactions"></a>
## 15. Adding half reactions

![15. Adding half reactions](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Potentials do not add, **energies** do: $\Delta G^\circ=-nFE^\circ$.
$$\boxed{E_3^\circ=\frac{n_1E_1^\circ+n_2E_2^\circ}{n_3}}$$

**Example:** $\mathrm{Fe^{3+}\to Fe^{2+}}$ ($0.77$, $1$) and $\mathrm{Fe^{2+}\to Fe}$ ($-0.44$, $2$): $\mathrm{Fe^{3+}\to Fe}$: $\dfrac{0.77-0.88}3=-0.04$ V.

**Disproportionation** ($\mathrm{2Cu^+\to Cu^{2+}+Cu}$) runs if the right potential is higher than the left one in $\mathrm{Cu^{2+}\overset{0.15}\to Cu^+\overset{0.52}\to Cu}$.

> [!WARNING]
> For a whole **cell** the electrons cancel: there you may simply subtract.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- Several steps of one element.

**When does it fail?** Only $\Delta G$ may be added.

**Do not mix it up with.** $n_3E_3=n_1E_1+n_2E_2$.

**Small example.** $1$ e⁻ at $1$ V, then $1$ e⁻ at $0$ V: both?

$0.5$ V.

**30-second question.** Right higher than left: what happens?

<details><summary>Answer</summary>

The middle one disproportionates.

</details>

</details>

📖 [Lesson 13: Adding potentials, and heat](./00-learn.md#l13) · ✏️ [M14](./02-solved-numericals.md#m14) [A12](./02-solved-numericals.md#a12) · 🎓 [JM1](./06-iit-jee.md#jm1)

---

<a id="16-temperature-and-the-cell"></a>
## 16. Temperature and the cell

![16. Temperature and the cell](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\Delta S^\circ=nF\frac{dE^\circ}{dT}\qquad\Delta H^\circ=-nF\left(E^\circ-T\frac{dE^\circ}{dT}\right)}$$

$\frac{dE}{dT}\gt0$: the working cell takes heat from outside. If $\Delta H^\circ\lt0$, it gives more work than $|\Delta H^\circ|$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- Voltage at different temperatures.

**When does it fail?** $F\cdot$V is joule, not kJ.

**Do not mix it up with.** $\Delta H=\Delta G+T\Delta S$.

**Small example.** $\dfrac{dE}{dT}=0$?

$\Delta S=0$.

**30-second question.** $\dfrac{dE}{dT}\gt0$: heat?

<details><summary>Answer</summary>

Taken from outside.

</details>

</details>

📖 [Lesson 13: Adding potentials, and heat](./00-learn.md#l13) · ✏️ [M15](./02-solved-numericals.md#m15) [A13](./02-solved-numericals.md#a13) · 🎓 [JM1](./06-iit-jee.md#jm1)

---

<a id="17-titration-with-a-conductivit"></a>
## 17. Titration with a conductivity meter

![17. Titration with a conductivity meter](./assets/cards/c17.webp)

🎬 **Moving picture.** Base drops into acid. The conductivity falls, turns at the end point and rises.

![Moving picture: titrate](./assets/anim/titrate.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Titration | Before the end point | After |
|---|---|---|
| HCl + NaOH | **falls**: $\mathrm{Na^+}$ replaces fast $\mathrm{H^+}$ | rises: $\mathrm{OH^-}$ |
| $\mathrm{CH_3COOH}$ + NaOH | rises slowly: salt forms | rises fast |
| $\mathrm{AgNO_3}$ + KCl | nearly constant: $\mathrm{K^+}$ replaces $\mathrm{Ag^+}$ | rises |

The kink is the end point.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![17. How to use it](./assets/cards/c17-use.webp)

**When do I use it?**

- $\kappa$ during a titration.

**When does it fail?** The end point is the **lowest** point here, not the highest.

**Do not mix it up with.** $\mathrm{H^+}$ and $\mathrm{OH^-}$ conduct best.

**Small example.** HCl + NaOH: before the end?

Falls: $\mathrm{H^+}$ is replaced by $\mathrm{Na^+}$.

**30-second question.** After it?

<details><summary>Answer</summary>

Rises: extra $\mathrm{OH^-}$.

</details>

</details>

📖 [Lesson 7: A conductivity meter as a detective](./00-learn.md#l7) · ✏️ [A14](./02-solved-numericals.md#a14) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA1](./06-iit-jee.md#ja1) [JA3](./06-iit-jee.md#ja3)

---

<a id="18-go-deeper-which-problem-trai"></a>
## 18. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Galvanic cell | [B1](./02-solved-numericals.md#b1--who-is-who), [P1](./03-practice.md#p1--direction), [P2](./03-practice.md#p2--bridge) | [P16](./03-practice.md#p16--two-half-cells) | [P31](./03-practice.md#p31--wrong-bridge) |
| Electrode potential, will it run? | [B2](./02-solved-numericals.md#b2--standard-voltage), [B3](./02-solved-numericals.md#b3--does-it-run), [P3](./03-practice.md#p3--voltage), [P4](./03-practice.md#p4--with-acid) | [M1](./02-solved-numericals.md#m1--sort-the-reducers), [P17](./03-practice.md#p17--storage) | [A3](./02-solved-numericals.md#a3--which-are-true), [P32](./03-practice.md#p32--oxidiser-and-ph) |
| Nernst | [B4](./02-solved-numericals.md#b4--diluted-copper), [B5](./02-solved-numericals.md#b5--hydrogen-and-ph), [P5](./03-practice.md#p5--half-as-strong) | [M2](./02-solved-numericals.md#m2--cell-with-dilute-silver), [M3](./02-solved-numericals.md#m3--ph-with-a-cell), [P18](./03-practice.md#p18--four-times), [P19](./03-practice.md#p19--unknown-strength) | [A1](./02-solved-numericals.md#a1--a-cell-with-four-partners), [P33](./03-practice.md#p33--standard-from-two) |
| Energy and equilibrium | [B6](./02-solved-numericals.md#b6--energy-of-the-daniell-cell), [B7](./02-solved-numericals.md#b7--from-k-to-e), [P6](./03-practice.md#p6--work) | [M4](./02-solved-numericals.md#m4--equilibrium-of-copper-and-silver), [P20](./03-practice.md#p20--constant-from-a-cell) | [A6](./02-solved-numericals.md#a6--equation-written-differently), [P34](./03-practice.md#p34--methanol-cell) |
| Conductivity | [B8](./02-solved-numericals.md#b8--cell-constant), [B9](./02-solved-numericals.md#b9--molar-conductivity), [P7](./03-practice.md#p7--resistance-to-conductivity), [P8](./03-practice.md#p8--more-water) | [M5](./02-solved-numericals.md#m5--column-of-base), [P21](./03-practice.md#p21--si-units) | [A8](./02-solved-numericals.md#a8--mixing-two-solutions), [P35](./03-practice.md#p35--which-conducts-best) |
| Strong, weak, Kohlrausch | [B10](./02-solved-numericals.md#b10--three-strong-ones), [B11](./02-solved-numericals.md#b11--degree-of-ionisation), [P9](./03-practice.md#p9--ions), [P10](./03-practice.md#p10--ammonia) | [M6](./02-solved-numericals.md#m6--straight-line-of-kcl), [M7](./02-solved-numericals.md#m7--silver-chloride-in-water), [P22](./03-practice.md#p22--formic-acid), [P23](./03-practice.md#p23--barium-sulphate) | [A4](./02-solved-numericals.md#a4--kohlrausch-with-calcium), [A9](./02-solved-numericals.md#a9--weak-acid-at-two-dilutions), [P36](./03-practice.md#p36--slow-lithium) |
| Faraday | [B12](./02-solved-numericals.md#b12--copper-plating), [B13](./02-solved-numericals.md#b13--how-much-charge), [P11](./03-practice.md#p11--time), [P12](./03-practice.md#p12--silver) | [M8](./02-solved-numericals.md#m8--three-cells-in-series), [M9](./02-solved-numericals.md#m9--nickel-and-efficiency), [P24](./03-practice.md#p24--gas-volume), [P25](./03-practice.md#p25--aluminium) | [A5](./02-solved-numericals.md#a5--alloy-on-the-cathode), [P37](./03-practice.md#p37--chlorine-and-hydroxide), [P38](./03-practice.md#p38--two-metals-together) |
| Who comes first? | [B14](./02-solved-numericals.md#b14--products), [P13](./03-practice.md#p13--copper-electrodes) | [M10](./02-solved-numericals.md#m10--ph-after-electrolysis), [P26](./03-practice.md#p26--silver-and-copper) | [A7](./02-solved-numericals.md#a7--matching-products), [P39](./03-practice.md#p39--at-the-cathode) |
| Batteries, fuel cells | [B15](./02-solved-numericals.md#b15--car-battery), [P14](./03-practice.md#p14--constant-voltage) | [M11](./02-solved-numericals.md#m11--hydrogen-fuel-cell), [P27](./03-practice.md#p27--lead-battery) | [A15](./02-solved-numericals.md#a15--breathing-on-the-space-station), [P40](./03-practice.md#p40--energy-of-a-car-battery) |
| Corrosion | [P15](./03-practice.md#p15--protection) | [P28](./03-practice.md#p28--tin-or-zinc) | [A10](./02-solved-numericals.md#a10--rust) |
| Concentration cells |  | [M12](./02-solved-numericals.md#m12--only-the-concentration-differs), [P29](./03-practice.md#p29--hydrogen-on-both-sides) | [A2](./02-solved-numericals.md#a2--two-acids-against-each-other), [P41](./03-practice.md#p41--pressure-cell) |
| Badly soluble salts, complexes |  | [M13](./02-solved-numericals.md#m13--solubility-from-a-cell) | [A11](./02-solved-numericals.md#a11--silver-complex), [P42](./03-practice.md#p42--silver-chloride-electrode) |
| Adding half reactions |  | [M14](./02-solved-numericals.md#m14--copper-in-two-steps), [P30](./03-practice.md#p30--iron-three-to-zero) | [A12](./02-solved-numericals.md#a12--manganese-steps), [P43](./03-practice.md#p43--chlorine-steps) |
| Temperature |  | [M15](./02-solved-numericals.md#m15--warmer-cell) | [A13](./02-solved-numericals.md#a13--cell-and-temperature), [P44](./03-practice.md#p44--zero-entropy) |
| Titration by conductivity |  |  | [A14](./02-solved-numericals.md#a14--conductivity-curve), [P45](./03-practice.md#p45--weak-acid-strong-base) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c19.webp)

> Anode oxidation, cathode reduction. $E^\circ_{cell}=E^\circ_{cathode}-E^\circ_{anode}$. $E=E^\circ-\frac{0.0591}n\log Q$. $\Delta G^\circ=-nFE^\circ$, $\log K=\frac{nE^\circ}{0.0591}$. $\kappa=\frac1R\cdot\frac lA$, $\Lambda_m=\frac{1000\kappa}C$, $\Lambda_m^\circ=$ sum of the ions, $\alpha=\frac{\Lambda_m}{\Lambda_m^\circ}$. Faraday: $w=\frac{M\thinspace It}{nF}$. Half reactions: add $nE^\circ$, not $E^\circ$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
