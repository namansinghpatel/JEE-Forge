# Current Electricity — Concepts

> **Class 12 · Physics · Chapter 3** — current and drift, resistance, power, cells, Kirchhoff's rules, bridges, meters and RC circuits
> **Prerequisites:** potential and capacitors (Chapter 2), simple integrals
> **JEE weightage:** Very high: one or two questions in every JEE Main paper (circuits, power, bridges). In Advanced: networks, RC circuits, unusual resistances.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Electric current](#1-electric-current)
2. [Drift of the electrons](#2-drift-of-the-electrons)
3. [Resistance](#3-resistance)
4. [Temperature and graphs](#4-temperature-and-graphs)
5. [Series and parallel](#5-series-and-parallel)
6. [Energy and power](#6-energy-and-power)
7. [Cells and inner resistance](#7-cells-and-inner-resistance)
8. [Cells together](#8-cells-together)
9. [Kirchhoff's rules](#9-kirchhoff-s-rules)
10. [Bridge](#10-bridge)
11. [Meters](#11-meters)

**Advanced (JEE Main & Advanced depth):**

12. [Network tricks](#12-network-tricks)
13. [Potential method and replacement source](#13-potential-method-and-replace)
14. [Current through odd shapes](#14-current-through-odd-shapes)
15. [Capacitor in a circuit](#15-capacitor-in-a-circuit)
16. [Heat balance](#16-heat-balance)
17. [🔭 Go deeper: which problem trains which idea](#17-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Current Electricity concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "how many electrons pass", current density | $I=\frac qt$, $J=\frac IA$ | [1](#1-electric-current) |
| "drift speed" | $I=neAv_d$ | [2](#2-drift-of-the-electrons) |
| length, area, "stretched" | $R=\frac{\rho L}A$, the volume stays | [3](#3-resistance) |
| "at ... °C", a bent graph | $R=R_0(1+\alpha\thinspace \Delta T)$ | [4](#4-temperature-and-graphs) |
| one after another or side by side | $R_1+R_2$; $\frac{R_1R_2}{R_1+R_2}$ | [5](#5-series-and-parallel) |
| watt, kWh, "brighter" | series: $I^2R$; parallel: $\frac{V^2}R$ | [6](#6-energy-and-power) |
| "emf", "inner resistance", greatest power | $V=\varepsilon-Ir$; $R=r$ | [7](#7-cells-and-inner-resistance) |
| several cells | series, parallel, rows: inner resistance = outer one | [8](#8-cells-together) |
| two sources in one network | point rule and loop rule | [9](#9-kirchhoff-s-rules) |
| four resistors and a meter in the middle | $\frac PQ=\frac RS$ | [10](#10-bridge) |
| galvanometer, ammeter, voltmeter | shunt parallel, large resistor in series | [11](#11-meters) |
| endless ladder, cube, wire circle | symmetry, "the rest looks the same" | [12](#12-network-tricks) |
| many branches at one point, one resistor is asked | potential method; open voltage and inner resistance | [13](#13-potential-method-and-replace) |
| cone, space between two balls, $J(r)$ | slices or rings, integral | [14](#14-current-through-odd-shapes) |
| a capacitor in the circuit | at once: wire; after a long time: cut; $\tau=RC$ | [15](#15-capacitor-in-a-circuit) |
| fuse, temperature of a hot wire | heat made = heat lost | [16](#16-heat-balance) |

</details>

---

<a id="1-electric-current"></a>
## 1. Electric current

![1. Electric current](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{I=\frac{dQ}{dt}}$$

- unit ampere: $1$ A $=1$ C/s
- direction: the way of the **positive** charge. Electrons in a metal run the other way
- a number with a sign, not a vector
- in a wire without branches $I$ is the **same everywhere**

**Current density** (a vector along the field):
$$J=\frac IA,\qquad\vec J=\sigma\vec E=\frac{\vec E}\rho$$

> [!TIP]
> $I$ given as a function of time: charge $Q=\displaystyle\int I\thinspace dt$, the area under the graph.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- Charge per time, or current per area.

**When does it fail?** The direction of $I$ is against the motion of the electrons.

**Do not mix it up with.** $I$ for the whole wire, $J$ for each square metre.

**Small example.** $0.5$ A for $4$ s: charge?

$2$ C.

**30-second question.** Thick and thin part in series: where is $I$ larger?

<details><summary>Answer</summary>

Nowhere: equal.

</details>

</details>

📖 [Lesson 1: What flows in a wire?](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B10](./02-solved-numericals.md#b10) [B15](./02-solved-numericals.md#b15)

---

<a id="2-drift-of-the-electrons"></a>
## 2. Drift of the electrons

![2. Drift of the electrons](./assets/cards/c2.webp)

🎬 **Moving picture.** Without a field the electrons only zigzag. With a field the whole swarm shifts slowly, against the field.

![Moving picture: drift](./assets/anim/drift.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Free electrons fly in all directions (about $10^6$ m/s). The field adds a tiny common shift, the **drift**:
$$\boxed{I=neAv_d\qquad v_d=\frac{eE\tau}m}$$

$n$ free electrons per m³, $\tau$ mean time between two collisions.

- $v_d$ is about $0.1$ mm/s
- mobility $\mu=\dfrac{v_d}E=\dfrac{e\tau}m$
- resistivity $\rho=\dfrac m{ne^2\tau}$

> [!NOTE]
> Why does the lamp light at once? The **field** runs through the wire with nearly the speed of light. All electrons start at the same time.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- "Drift speed", "free electrons per m³".

**When does it fail?** Drift is slow. The signal still runs nearly at light speed.

**Do not mix it up with.** Random speed: $10^5$ m/s and more. Drift: under $1$ mm/s.

**Small example.** Same current, double area?

Half the drift speed.

**30-second question.** $v_d$ and the field?

<details><summary>Answer</summary>

Proportional.

</details>

</details>

📖 [Lesson 2: The slow march of the electrons](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) [A13](./02-solved-numericals.md#a13) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA1](./06-iit-jee.md#ja1)

---

<a id="3-resistance"></a>
## 3. Resistance

![3. Resistance](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{V=IR\qquad R=\frac{\rho L}A}$$

$\rho$ depends on the material and the temperature, not on the form.

**Same amount of metal** (volume stays): $R\propto L^2\propto\dfrac1{A^2}\propto\dfrac1{r^4}$.

| Change | New $R$ |
|---|---|
| stretched to $n$ times the length | $n^2R$ |
| stretched by $1\thinspace \%$ | $+2\thinspace \%$ |
| folded in the middle (two halves side by side) | $\dfrac R4$ |

> [!WARNING]
> Is the wire **cut** or **stretched**? Cut: $A$ stays. Stretched: the volume stays.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Wire with length and cross-section.

**When does it fail?** Stretching changes $L$ **and** $A$.

**Do not mix it up with.** $R$ belongs to the piece, $\rho$ to the material.

**Small example.** $3$ times as long by stretching?

$9R$.

**30-second question.** Radius doubled, same length?

<details><summary>Answer</summary>

$\dfrac R4$.

</details>

</details>

📖 [Lesson 3: Why wires resist](./00-learn.md#l3) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [M1](./02-solved-numericals.md#m1) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA1](./06-iit-jee.md#ja1) [JA7](./06-iit-jee.md#ja7)

---

<a id="4-temperature-and-graphs"></a>
## 4. Temperature and graphs

![4. Temperature and graphs](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{R=R_0\left(1+\alpha(T-T_0)\right)}$$

| Material | $\alpha$ | Reason |
|---|---|---|
| metal | $+$, about $4\times10^{-3}$ per K | more collisions, $\tau$ falls |
| semiconductor, insulator | $-$ | many more free charges, $n$ grows strongly |
| constantan, manganin | nearly $0$ | good for standard resistors |

- slope of $V$ against $I$: $R$. Slope of $I$ against $V$: $\dfrac1R$
- lamp: gets hot, $R$ grows with $I$

> [!TIP]
> Two lines of $I$ against $V$ for one metal wire: the **flatter** one belongs to the higher temperature.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Temperatures, or a graph $I$ against $V$.

**When does it fail?** Semiconductors: $\alpha$ is negative.

**Do not mix it up with.** Ohm's law: a **straight** line through zero.

**Small example.** $100$ Ω at $0$ °C, $\alpha=0.004$: at $50$ °C?

$120$ Ω.

**30-second question.** Why is a bulb better cold?

<details><summary>Answer</summary>

The cold wire has a small $R$: high current at the start.

</details>

</details>

📖 [Lesson 4: Hot wires and bent graphs](./00-learn.md#l4) · ✏️ [B9](./02-solved-numericals.md#b9) [M12](./02-solved-numericals.md#m12) [A10](./02-solved-numericals.md#a10) [A14](./02-solved-numericals.md#a14) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA3](./06-iit-jee.md#ja3)

---

<a id="5-series-and-parallel"></a>
## 5. Series and parallel

![5. Series and parallel](./assets/cards/c5.webp)

🎬 **Moving picture.** At a branch the current divides. More charges take the way with the smaller resistance.

![Moving picture: divide](./assets/anim/divide.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Series | Parallel |
|---|---|---|
| same | $I$ | $V$ |
| adds | $V$ | $I$ |
| total | $R_1+R_2$ | $\dfrac{R_1R_2}{R_1+R_2}$ |
| $n$ equal | $nR$ | $\dfrac Rn$ |

**Dividing:**
$$V_1=V\frac{R_1}{R_1+R_2}\text{ (series)},\qquad I_1=I\frac{R_2}{R_1+R_2}\text{ (parallel)}$$

Parallel: the total is smaller than the smallest one.

> [!WARNING]
> Both ends of a resistor on the same wire: no voltage, no current. Leave it out.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Resistors in groups.

**When does it fail?** Look at the joints, not at the drawing.

**Do not mix it up with.** Series: same **current**. Parallel: same **voltage**.

**Small example.** $n$ equal $R$ in parallel?

$\dfrac Rn$.

**30-second question.** Parallel: smaller or larger than the smallest?

<details><summary>Answer</summary>

Smaller.

</details>

</details>

📖 [Lesson 5: One after the other, side by side](./00-learn.md#l5) · ✏️ [B5](./02-solved-numericals.md#b5) [B14](./02-solved-numericals.md#b14) [M14](./02-solved-numericals.md#m14) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM7](./06-iit-jee.md#jm7) [JA4](./06-iit-jee.md#ja4)

---

<a id="6-energy-and-power"></a>
## 6. Energy and power

![6. Energy and power](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P=VI=I^2R=\frac{V^2}R}$$

Heat $H=I^2Rt$. $1$ kWh $=3.6\times10^6$ J.

**Bulb** with $P$ and $V$ printed on it: $R=\dfrac{V^2}P$. Large power = **small** resistance.

| Joined | Brighter is | Total power |
|---|---|---|
| parallel (house) | the one with large $P$ | $P_1+P_2$ |
| series | the one with **small** $P$ | $\dfrac{P_1P_2}{P_1+P_2}$ |

> [!TIP]
> Same $I$: use $I^2R$. Same $V$: use $\dfrac{V^2}R$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Heat, bulbs, bills.

**When does it fail?** The printed power holds only at the printed voltage.

**Do not mix it up with.** In **series** the larger $R$ is brighter, in **parallel** the smaller one.

**Small example.** $1000$ W at $220$ V, now at $110$ V?

$250$ W.

**30-second question.** kWh is a unit of?

<details><summary>Answer</summary>

Energy.

</details>

</details>

📖 [Lesson 6: Heat and light](./00-learn.md#l6) · ✏️ [B6](./02-solved-numericals.md#b6) [B7](./02-solved-numericals.md#b7) [M2](./02-solved-numericals.md#m2) [M10](./02-solved-numericals.md#m10) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

---

<a id="7-cells-and-inner-resistance"></a>
## 7. Cells and inner resistance

![7. Cells and inner resistance](./assets/cards/c7.webp)

🎬 **Moving picture.** The charge is lifted by the cell and falls through the resistors. The heights show the potential, step by step.

![Moving picture: circuit](./assets/anim/circuit.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**emf** $\varepsilon$: energy per charge that the cell gives. Inside it has a resistance $r$.

$$\boxed{I=\frac\varepsilon{R+r}\qquad V=\varepsilon-Ir}$$

| Case | Voltage at the poles |
|---|---|
| no current | $\varepsilon$ |
| cell gives current | $\varepsilon-Ir$ |
| cell is **charged** | $\varepsilon+Ir$ |
| short circuit | $0$, $I=\dfrac\varepsilon r$ |

**Greatest power outside** at $R=r$: $P_{\max}=\dfrac{\varepsilon^2}{4r}$. Then only half of the energy is useful.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- A battery that gets weaker under load.

**When does it fail?** $V=\varepsilon$ only if no current flows.

**Do not mix it up with.** Discharging: $V=\varepsilon-Ir$. Charging: $V=\varepsilon+Ir$.

**Small example.** $6$ V, $1$ Ω, $2$ A?

$4$ V at the poles.

**30-second question.** Greatest power outside?

<details><summary>Answer</summary>

At $R=r$.

</details>

</details>

📖 [Lesson 7: The real cell](./00-learn.md#l7) · ✏️ [B8](./02-solved-numericals.md#b8) [M3](./02-solved-numericals.md#m3) [M7](./02-solved-numericals.md#m7) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM10](./06-iit-jee.md#jm10) [JA1](./06-iit-jee.md#ja1)

---

<a id="8-cells-together"></a>
## 8. Cells together

![8. Cells together](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Joined | emf | Inner resistance |
|---|---|---|
| $n$ equal in series | $n\varepsilon$ | $nr$ |
| $m$ equal in parallel | $\varepsilon$ | $\dfrac rm$ |
| $n$ in a row, $m$ rows | $n\varepsilon$ | $\dfrac{nr}m$ |
| one of them reversed (series) | $(n-2)\varepsilon$ | $nr$ |

Greatest current for given $nm$ cells: $R=\dfrac{nr}m$.

**Two different cells in parallel:**
$$\varepsilon=\frac{\dfrac{\varepsilon_1}{r_1}+\dfrac{\varepsilon_2}{r_2}}{\dfrac1{r_1}+\dfrac1{r_2}},\qquad\frac1r=\frac1{r_1}+\frac1{r_2}$$

Poles the other way round: minus sign for this cell.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- Many equal cells.

**When does it fail?** More cells do not always give more current.

**Do not mix it up with.** Large $R$: series. Small $R$: parallel.

**Small example.** Two cells $1.5$ V, $1$ Ω parallel: as one cell?

$1.5$ V, $0.5$ Ω.

**30-second question.** One cell of four in series is reversed: emf?

<details><summary>Answer</summary>

$2\varepsilon$.

</details>

</details>

📖 [Lesson 8: Cells in a team](./00-learn.md#l8) · ✏️ [B13](./02-solved-numericals.md#b13) [M6](./02-solved-numericals.md#m6) · 🎓 [JM9](./06-iit-jee.md#jm9)

---

<a id="9-kirchhoff-s-rules"></a>
## 9. Kirchhoff's rules

![9. Kirchhoff's rules](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\sum I_{in}=\sum I_{out}\qquad\sum\Delta V=0\text{ in a loop}}$$

First rule: charge is kept. Second rule: energy is kept.

**Signs when you walk along the loop:**

| You cross | $\Delta V$ |
|---|---|
| a resistor along the current | $-IR$ |
| a resistor against the current | $+IR$ |
| a cell from $-$ to $+$ | $+\varepsilon$ |
| a cell from $+$ to $-$ | $-\varepsilon$ |

> [!TIP]
> Choose the directions of the currents freely. A negative result means: it runs the other way.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Several sources or loops.

**When does it fail?** A negative result is no mistake: the current flows the other way.

**Do not mix it up with.** **Point:** charge is conserved. **Loop:** energy is conserved.

**Small example.** $3$ A in, $1$ A out: third wire?

$2$ A out.

**30-second question.** Through a resistor along the current: voltage?

<details><summary>Answer</summary>

Falls by $IR$.

</details>

</details>

📖 [Lesson 9: Kirchhoff: walk around once](./00-learn.md#l9) · ✏️ [B10](./02-solved-numericals.md#b10) [M4](./02-solved-numericals.md#m4) [A2](./02-solved-numericals.md#a2) [A10](./02-solved-numericals.md#a10) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA2](./06-iit-jee.md#ja2) [JA5](./06-iit-jee.md#ja5)

---

<a id="10-bridge"></a>
## 10. Bridge

![10. Bridge](./assets/cards/c10.webp)

🎬 **Moving picture.** The sliding contact moves along the wire. The needle shows zero only at one place: balance.

![Moving picture: bridge](./assets/anim/bridge.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac PQ=\frac RS}$$

Then B and D have the same potential, no current through the middle. Leave the middle resistor out.

**Metre bridge:** a wire of $100$ cm, balance at $l$ from the left end:
$$\frac RS=\frac l{100-l}$$

- battery and galvanometer exchanged: still balanced
- most exact near the middle

> [!NOTE]
> End correction: add small lengths $\alpha$ and $\beta$ at both ends: $\dfrac RS=\dfrac{l+\alpha}{100-l+\beta}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- A bridge or a metre bridge.

**When does it fail?** Unbalanced: the middle must not be left out.

**Do not mix it up with.** Balance means: no **current**, same potential.

**Small example.** $4$ Ω left, balance at $50$ cm: right?

$4$ Ω.

**30-second question.** Exchange battery and meter: still balanced?

<details><summary>Answer</summary>

Yes.

</details>

</details>

📖 [Lesson 10: The bridge: looking for zero](./00-learn.md#l10) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M9](./02-solved-numericals.md#m9) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA5](./06-iit-jee.md#ja5)

---

<a id="11-meters"></a>
## 11. Meters

![11. Meters](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Galvanometer: resistance $G$, full scale at $I_g$.

| Wanted | Add | Value |
|---|---|---|
| ammeter up to $I$ | small resistor **parallel** (shunt) | $S=\dfrac{I_gG}{I-I_g}$ |
| voltmeter up to $V$ | large resistor in **series** | $R=\dfrac V{I_g}-G$ |

- ammeter: into the branch, ideal $0$ Ω. Voltmeter: across, ideal $\infty$
- a real voltmeter draws current and shows **too little**

**Potentiometer:** the voltage falls evenly along a wire: $V=kl$. At balance no current flows from the tested cell.
$$\frac{\varepsilon_1}{\varepsilon_2}=\frac{l_1}{l_2},\qquad r=R\thinspace \frac{l_1-l_2}{l_2}$$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- A meter is built or disturbs.

**When does it fail?** The ammeter belongs in series, the voltmeter parallel.

**Do not mix it up with.** **Ammeter:** small $R$. **Voltmeter:** large $R$.

**Small example.** $G=50$ Ω, $2$ mA, up to $1$ V?

$500-50=450$ Ω in series.

**30-second question.** Ideal voltmeter: current?

<details><summary>Answer</summary>

Zero.

</details>

</details>

📖 [Lesson 11: Meters that do not disturb](./00-learn.md#l11) · ✏️ [M8](./02-solved-numericals.md#m8) [M14](./02-solved-numericals.md#m14) [A11](./02-solved-numericals.md#a11) · 🎓 [JM7](./06-iit-jee.md#jm7) [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4)

---

<a id="12-network-tricks"></a>
## 12. Network tricks

![12. Network tricks](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. **Same potential, same letter.** Redraw.
2. **Balanced bridge** inside: leave the middle out.
3. **Symmetry left–right** (mirror through the line AB): mirror points have equal potential, join them.
4. **Symmetry front–back** (mirror that exchanges A and B): all points on the mirror have $\dfrac V2$.
5. **Endless ladder:** series $R_1$, across $R_2$: $R=R_1+\dfrac{R_2R}{R_2+R}$.
6. **Triangle to star:** $r_a=\dfrac{R_{ab}R_{ac}}{R_{ab}+R_{bc}+R_{ca}}$. Three equal $R$: $\dfrac R3$.

| Cube, 12 equal $R$, between | Total |
|---|---|
| ends of an edge | $\dfrac7{12}R$ |
| ends of a face diagonal | $\dfrac34R$ |
| ends of the space diagonal | $\dfrac56R$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Cubes, circles, ladders.

**When does it fail?** Use symmetry only for points that are really equal.

**Do not mix it up with.** Same potential: join or cut, nothing changes.

**Small example.** Circle of $12$ Ω, opposite points?

$6\parallel6=3$ Ω.

**30-second question.** Endless ladder?

<details><summary>Answer</summary>

$R$ = one step with $R$ behind it.

</details>

</details>

📖 [Lesson 12: Networks that look terrible](./00-learn.md#l12) · ✏️ [M5](./02-solved-numericals.md#m5) [A5](./02-solved-numericals.md#a5) [A6](./02-solved-numericals.md#a6) · 🎓 [JA10](./06-iit-jee.md#ja10)

---

<a id="13-potential-method-and-replace"></a>
## 13. Potential method and replacement source

![13. Potential method and replacement source](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Potential method:** set one point to $0$. Unknown points $x$, $y$. At each: sum of all currents that flow away $=0$:
$$\frac{x-V_1}{R_1}+\frac{x-V_2}{R_2}+\ldots=0$$

Usually fewer equations than with loops.

**Replacement source (Thevenin):** any network between two points acts like one cell.

- $\varepsilon'$: voltage between the points **without** the branch you look at
- $r'$: resistance between them, all cells replaced by their $r$

Then $I=\dfrac{\varepsilon'}{r'+R}$. Very useful for "greatest power" and for the time constant.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- One unknown point, or one resistor changes.

**When does it fail?** For the inner resistance replace **sources by wires**.

**Do not mix it up with.** Open voltage = replacement emf.

**Small example.** Point joined by equal $R$ to $6$ V and $0$ V?

$3$ V.

**30-second question.** Greatest power for the resistor?

<details><summary>Answer</summary>

$R$ = replacement inner resistance.

</details>

</details>

📖 [Lesson 9: Kirchhoff: walk around once](./00-learn.md#l9), [Lesson 12: Networks that look terrible](./00-learn.md#l12) · ✏️ [M15](./02-solved-numericals.md#m15) [A2](./02-solved-numericals.md#a2) [A12](./02-solved-numericals.md#a12) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA2](./06-iit-jee.md#ja2) [JA5](./06-iit-jee.md#ja5)

---

<a id="14-current-through-odd-shapes"></a>
## 14. Current through odd shapes

![14. Current through odd shapes](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Cut into thin layers across the current and add: $R=\displaystyle\int\frac{\rho\thinspace dx}{A(x)}$.

| Body | $R$ |
|---|---|
| tube from inside to outside, length $L$ | $\dfrac\rho{2\pi L}\ln\dfrac ba$ |
| hollow ball from inside to outside | $\dfrac\rho{4\pi}\left(\dfrac1a-\dfrac1b\right)$ |
| cone piece with end radii $a$, $b$ | $\dfrac{\rho L}{\pi ab}$ |

$J$ not even over the cross-section: $I=\displaystyle\int J\cdot2\pi r\thinspace dr$.

**Wire that gets thinner:** $I$ is the same, but where $A$ is smaller, $J$, $E$, $v_d$ and the heat per length are larger.

> [!NOTE]
> Same formula as for capacitors: $RC=\rho\varepsilon$ for the same shape.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- The cross-section or $J$ changes.

**When does it fail?** No mean values: integrate.

**Do not mix it up with.** Along the current: add resistances. Across: add currents.

**Small example.** Small $dR$ of a slice?

$\dfrac{\rho\thinspace dx}A$.

**30-second question.** Ring in a wire: area?

<details><summary>Answer</summary>

$2\pi r\thinspace dr$.

</details>

</details>

📖 [Lesson 3: Why wires resist](./00-learn.md#l3) · ✏️ [M11](./02-solved-numericals.md#m11) [A3](./02-solved-numericals.md#a3) [A4](./02-solved-numericals.md#a4) [A13](./02-solved-numericals.md#a13) · 🎓 [JM2](./06-iit-jee.md#jm2) [JA1](./06-iit-jee.md#ja1) [JA7](./06-iit-jee.md#ja7)

---

<a id="15-capacitor-in-a-circuit"></a>
## 15. Capacitor in a circuit

![15. Capacitor in a circuit](./assets/cards/c15.webp)

🎬 **Moving picture.** The capacitor fills quickly at first, then more and more slowly. The current falls in the same way.

![Moving picture: rc](./assets/anim/rc.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\tau=RC}$$

| | Charging | Discharging |
|---|---|---|
| charge | $Q_0\left(1-e^{-t/\tau}\right)$ | $Q_0e^{-t/\tau}$ |
| current | $\dfrac\varepsilon Re^{-t/\tau}$ | $\dfrac{Q_0}{RC}e^{-t/\tau}$ |

- at the first moment an empty capacitor acts like a **wire**
- after a long time like a **cut**: no current in its branch
- after $\tau$: $63\thinspace \%$. Half: $t=0.693\tau$

> [!TIP]
> Several resistors: $\tau=r'C$ with the replacement resistance $r'$ seen from the capacitor.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- $R$ and $C$ together.

**When does it fail?** The capacitor does not always get the battery voltage.

**Do not mix it up with.** At the start: wire (if empty). At the end: cut.

**Small example.** $R=1$ kΩ, $C=1$ μF: $\tau$?

$1$ ms.

**30-second question.** After one $\tau$: how full?

<details><summary>Answer</summary>

$63\%$.

</details>

</details>

📖 [Lesson 13: A capacitor joins the circuit](./00-learn.md#l13) · ✏️ [M13](./02-solved-numericals.md#m13) [A1](./02-solved-numericals.md#a1) [A8](./02-solved-numericals.md#a8) [A9](./02-solved-numericals.md#a9) · 🎓 [JA2](./06-iit-jee.md#ja2) [JA9](./06-iit-jee.md#ja9)

---

<a id="16-heat-balance"></a>
## 16. Heat balance

![16. Heat balance](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Coils and water** at the same voltage: times $t_1$, $t_2$. Parallel: $\dfrac{t_1t_2}{t_1+t_2}$. Series: $t_1+t_2$.

**Fuse:** heat $I^2\dfrac{\rho L}{\pi r^2}$ against cooling $\propto2\pi rL$: melting current $I\propto r^{3/2}$, independent of the length.

**Steady temperature:** $\dfrac{V^2}{R_0(1+\alpha\theta)}=h\theta$.

**Power lines:** for a given power $P$ the loss is $\left(\dfrac PV\right)^2R$. Ten times the voltage: a hundredth of the loss.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- "Melts", "which temperature", power lost in cables.

**When does it fail?** The hot resistance counts, not the cold one.

**Do not mix it up with.** Made: $I^2R$. Lost: through the **surface**.

**Small example.** Cable power loss, voltage doubled, same power?

A quarter.

**30-second question.** Steady temperature means?

<details><summary>Answer</summary>

Heat made = heat lost.

</details>

</details>

📖 [Lesson 6: Heat and light](./00-learn.md#l6) · ✏️ [A7](./02-solved-numericals.md#a7) [A14](./02-solved-numericals.md#a14) [A15](./02-solved-numericals.md#a15) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

---

<a id="17-go-deeper-which-problem-trai"></a>
## 17. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Current, charge | [B1](./02-solved-numericals.md#b1--counting-electrons), [B15](./02-solved-numericals.md#b15--current-density), [P1](./03-practice.md#p1--one-minute) | [M11](./02-solved-numericals.md#m11--more-at-the-edge), [P22](./03-practice.md#p22--field-in-the-wire) | [P33](./03-practice.md#p33--density-with-r-squared), [P43](./03-practice.md#p43--falling-current) |
| Drift | [B2](./02-solved-numericals.md#b2--slow-electrons), [P10](./03-practice.md#p10--double-voltage), [P11](./03-practice.md#p11--double-length) | [P15](./03-practice.md#p15--hot-semiconductor) | [A13](./02-solved-numericals.md#a13--thick-and-thin) |
| Resistance | [B3](./02-solved-numericals.md#b3--copper-wire), [B4](./02-solved-numericals.md#b4--stretched), [P3](./03-practice.md#p3--shorter-and-thicker), [P13](./03-practice.md#p13--five-from-tens) | [M1](./02-solved-numericals.md#m1--ten-per-cent-longer), [P16](./03-practice.md#p16--wire-triangle), [P21](./03-practice.md#p21--heat-in-two-wires) | [A3](./02-solved-numericals.md#a3--cone), [A4](./02-solved-numericals.md#a4--from-inside-to-outside), [P34](./03-practice.md#p34--tube) |
| Temperature, graphs | [B9](./02-solved-numericals.md#b9--warm-wire), [P4](./03-practice.md#p4--two-lines), [P15](./03-practice.md#p15--hot-semiconductor) | [M12](./02-solved-numericals.md#m12--independent-of-temperature), [P28](./03-practice.md#p28--double-resistance) | [A14](./02-solved-numericals.md#a14--temperature-of-a-wire), [P41](./03-practice.md#p41--curved-line) |
| Series, parallel | [B5](./02-solved-numericals.md#b5--mixed-circuit), [B14](./02-solved-numericals.md#b14--voltage-divider), [P2](./03-practice.md#p2--three-resistors), [P9](./03-practice.md#p9--series-to-parallel) | [P17](./03-practice.md#p17--dividing-the-current), [P24](./03-practice.md#p24--ladder-of-equal-ones) | [A5](./02-solved-numericals.md#a5--wire-circle), [P35](./03-practice.md#p35--square-with-a-diagonal) |
| Power | [B6](./02-solved-numericals.md#b6--light-bulb), [B7](./02-solved-numericals.md#b7--electricity-bill), [P5](./03-practice.md#p5--half-the-voltage), [P6](./03-practice.md#p6--kilowatt-hour) | [M2](./02-solved-numericals.md#m2--two-bulbs), [M10](./02-solved-numericals.md#m10--kettle-with-two-coils), [P20](./03-practice.md#p20--which-one-burns), [P29](./03-practice.md#p29--high-voltage-line) | [A7](./02-solved-numericals.md#a7--fuse-wire), [A15](./02-solved-numericals.md#a15--cables-of-the-space-station), [P45](./03-practice.md#p45--jupiter-and-io) |
| Cells | [B8](./02-solved-numericals.md#b8--real-cell), [B13](./02-solved-numericals.md#b13--series-or-parallel), [P7](./03-practice.md#p7--short-circuit), [P8](./03-practice.md#p8--charging) | [M3](./02-solved-numericals.md#m3--two-measurements), [M6](./02-solved-numericals.md#m6--best-grouping), [M7](./02-solved-numericals.md#m7--greatest-power), [P18](./03-practice.md#p18--one-turned-round), [P19](./03-practice.md#p19--equal-power), [P25](./03-practice.md#p25--against-each-other), [P30](./03-practice.md#p30--two-different-cells) | [P42](./03-practice.md#p42--half-of-r), [P37](./03-practice.md#p37--what-is-true) |
| Kirchhoff, potentials | [B10](./02-solved-numericals.md#b10--at-a-branch-point) | [M4](./02-solved-numericals.md#m4--who-feeds-whom), [M15](./02-solved-numericals.md#m15--three-branches), [P25](./03-practice.md#p25--against-each-other) | [A2](./02-solved-numericals.md#a2--bridge-out-of-balance), [A10](./02-solved-numericals.md#a10--not-ohm), [A12](./02-solved-numericals.md#a12--replacement-source) |
| Bridge | [B11](./02-solved-numericals.md#b11--bridge), [B12](./02-solved-numericals.md#b12--metre-bridge), [P14](./03-practice.md#p14--exchange) | [M9](./02-solved-numericals.md#m9--shifted-balance), [P26](./03-practice.md#p26--moving-balance) | [A2](./02-solved-numericals.md#a2--bridge-out-of-balance), [P35](./03-practice.md#p35--square-with-a-diagonal) |
| Meters | [P12](./03-practice.md#p12--ideal-meters) | [M8](./02-solved-numericals.md#m8--new-meters-from-an-old-one), [M14](./02-solved-numericals.md#m14--the-meter-disturbs), [P23](./03-practice.md#p23--wider-range) | [A11](./02-solved-numericals.md#a11--small-voltages), [P39](./03-practice.md#p39--sum-and-difference) |
| Networks | [P2](./03-practice.md#p2--three-resistors) | [M5](./02-solved-numericals.md#m5--endless-ladder), [P24](./03-practice.md#p24--ladder-of-equal-ones) | [A5](./02-solved-numericals.md#a5--wire-circle), [A6](./02-solved-numericals.md#a6--matching-cube), [P36](./03-practice.md#p36--edge-of-a-cube), [P44](./03-practice.md#p44--triangle-to-star) |
| RC circuits | [P27](./03-practice.md#p27--blocked) | [M13](./02-solved-numericals.md#m13--capacitor-at-rest) | [A1](./02-solved-numericals.md#a1--filling-up), [A8](./02-solved-numericals.md#a8--after-the-switch), [A9](./02-solved-numericals.md#a9--rc-with-two-resistors), [P31](./03-practice.md#p31--time-constant), [P32](./03-practice.md#p32--heat-of-charging), [P40](./03-practice.md#p40--discharging) |
| Units | [P6](./03-practice.md#p6--kilowatt-hour) | [P38](./03-practice.md#p38--matching-units) | [P38](./03-practice.md#p38--matching-units) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c18.webp)

> $I=\frac{dQ}{dt}=neAv_d$. $V=IR$, $R=\frac{\rho L}A$, $R=R_0(1+\alpha\Delta T)$. $P=VI=I^2R=\frac{V^2}R$. Cell: $I=\frac\varepsilon{R+r}$, $V=\varepsilon-Ir$, greatest power at $R=r$. Kirchhoff: currents at a point, voltages in a loop. Bridge: $\frac PQ=\frac RS$. RC: $\tau=RC$, first a wire, at the end a cut.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
